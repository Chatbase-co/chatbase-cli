import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { MockAgent, setGlobalDispatcher } from 'undici'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import LeadsList from '../../src/commands/leads/list.js'

const BASE = 'https://www.chatbase.co'
const LIST_PATH = '/api/v2/agents/agt_1/leads'
let mock: MockAgent

beforeEach(() => {
    mock = new MockAgent()
    mock.disableNetConnect()
    setGlobalDispatcher(mock)
    vi.stubEnv('CHATBASE_API_KEY', 'sk-test')
    vi.stubEnv('CHATBASE_AGENT_ID', 'agt_1')
    vi.stubEnv(
        'XDG_CONFIG_HOME',
        fs.mkdtempSync(path.join(os.tmpdir(), 'cb-leads-'))
    )
})

afterEach(async () => {
    await mock.close()
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
})

const full = {
    id: 7,
    conversationId: 'conv_1',
    name: 'Ada',
    email: 'ada@example.com',
    phone: '+100',
    whatsappUsername: 'ada_wa',
    profileUrl: 'https://example.com/ada',
    customFields: { plan: 'pro' },
    createdAt: 1790000000
}
const redacted = {
    ...full,
    id: 8,
    conversationId: null,
    name: null,
    email: null,
    phone: null,
    whatsappUsername: null,
    profileUrl: null,
    customFields: null
}

function stdout() {
    return vi.spyOn(process.stdout, 'write').mockReturnValue(true)
}
const joined = (spy: { mock: { calls: unknown[][] } }) =>
    spy.mock.calls.map((c) => String(c[0])).join('')

describe('chatbase leads list', () => {
    it('renders rows with null fields as blanks', async () => {
        mock.get(BASE)
            .intercept({ path: LIST_PATH, method: 'GET' })
            .reply(200, {
                data: [full, redacted],
                pagination: { cursor: null, hasMore: false }
            })
        const out = stdout()
        await LeadsList.run(['--plain'], process.cwd())
        const text = joined(out)
        expect(text).toContain(
            '7\tAda\tada@example.com\t+100\tada_wa\thttps://example.com/ada\tconv_1\t{"plan":"pro"}\t1790000000'
        )
        expect(text).toContain('8\t\t\t\t\t\t\t\t1790000000')
    })

    it('sends filters under their spec names', async () => {
        mock.get(BASE)
            .intercept({
                path: LIST_PATH,
                method: 'GET',
                query: {
                    startDate: '2026-11-01',
                    endDate: '2026-11-10',
                    limit: '5'
                }
            })
            .reply(200, {
                data: [],
                pagination: { cursor: null, hasMore: false }
            })
        stdout()
        await LeadsList.run(
            [
                '--start-date',
                '2026-11-01',
                '--end-date',
                '2026-11-10',
                '--limit',
                '5',
                '--json'
            ],
            process.cwd()
        )
    })

    it('rejects --limit above 100 before calling the API', async () => {
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            LeadsList.run(['--limit', '101'], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 2 } })
    })

    it('--all pages through an empty page while hasMore is true', async () => {
        mock.get(BASE)
            .intercept({ path: LIST_PATH, method: 'GET' })
            .reply(200, {
                data: [],
                pagination: { cursor: 'c1', hasMore: true }
            })
        mock.get(BASE)
            .intercept({
                path: LIST_PATH,
                method: 'GET',
                query: { cursor: 'c1' }
            })
            .reply(200, {
                data: [full],
                pagination: { cursor: null, hasMore: false }
            })
        const out = stdout()
        await LeadsList.run(['--all', '--json'], process.cwd())
        expect(JSON.parse(joined(out))).toEqual({
            data: [full],
            pagination: { cursor: null, hasMore: false }
        })
    })

    it('explains VALIDATION_INVALID_DATE_RANGE', async () => {
        mock.get(BASE)
            .intercept({
                path: LIST_PATH,
                method: 'GET',
                query: { startDate: '2026-11-10', endDate: '2026-11-01' }
            })
            .reply(400, {
                error: {
                    code: 'VALIDATION_INVALID_DATE_RANGE',
                    message: 'startDate must not be after endDate'
                }
            })
        const err = vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            LeadsList.run(
                ['--start-date', '2026-11-10', '--end-date', '2026-11-01'],
                process.cwd()
            )
        ).rejects.toMatchObject({ oclif: { exit: 1 } })
        expect(joined(err)).toContain('Swap them')
    })
})
