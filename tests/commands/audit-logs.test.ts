import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { MockAgent, setGlobalDispatcher } from 'undici'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import AuditLogsList from '../../src/commands/audit-logs/list.js'

const BASE = 'https://www.chatbase.co'
const PATH = '/api/v2/audit-logs'
let mock: MockAgent

beforeEach(() => {
    mock = new MockAgent()
    mock.disableNetConnect()
    setGlobalDispatcher(mock)
    vi.stubEnv('CHATBASE_API_KEY', 'sk-test')
    vi.stubEnv(
        'XDG_CONFIG_HOME',
        fs.mkdtempSync(path.join(os.tmpdir(), 'cb-audit-'))
    )
})

afterEach(async () => {
    await mock.close()
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
})

const event = {
    id: 'evt_1',
    action: 'export',
    entityType: 'conversation',
    entityId: 'agt_1',
    userId: null,
    actorEmail: 'sam@example.com',
    actorName: null,
    changes: null,
    metadata: null,
    createdAt: '2026-12-01T10:00:00.000Z'
}
const anon = {
    ...event,
    id: 'evt_2',
    actorEmail: null,
    actorName: null,
    userId: null
}

const stdout = () => vi.spyOn(process.stdout, 'write').mockReturnValue(true)
const joined = (spy: ReturnType<typeof stdout>) =>
    spy.mock.calls.map((c) => String(c[0])).join('')

describe('chatbase audit-logs list', () => {
    it('renders plain rows and empty actor for null fields', async () => {
        mock.get(BASE)
            .intercept({ path: PATH, method: 'GET' })
            .reply(200, {
                data: [event, anon],
                pagination: { cursor: null, hasMore: false }
            })
        const out = stdout()
        await AuditLogsList.run(['--plain'], process.cwd())
        const text = joined(out)
        expect(text).toContain(
            '2026-12-01T10:00:00.000Z\texport\tconversation\tagt_1\tsam@example.com\tevt_1'
        )
        expect(text).toContain('agt_1\t\tevt_2')
        expect(text).not.toContain('null')
    })

    it('sends filters under their spec names', async () => {
        mock.get(BASE)
            .intercept({
                path: PATH,
                method: 'GET',
                query: {
                    limit: '5',
                    startDate: '2026-12-01',
                    endDate: '2026-12-08',
                    entityType: 'api_key',
                    action: 'sign_in'
                }
            })
            .reply(200, {
                data: [event],
                pagination: { cursor: null, hasMore: false }
            })
        const out = stdout()
        await AuditLogsList.run(
            [
                '--limit',
                '5',
                '--start-date',
                '2026-12-01',
                '--end-date',
                '2026-12-08',
                '--entity-type',
                'api_key',
                '--action',
                'sign_in',
                '--json'
            ],
            process.cwd()
        )
        expect(JSON.parse(joined(out)).data).toEqual([event])
    })

    it('--all pages through an empty page while hasMore is true', async () => {
        mock.get(BASE)
            .intercept({ path: PATH, method: 'GET' })
            .reply(200, {
                data: [],
                pagination: { cursor: 'c1', hasMore: true }
            })
        mock.get(BASE)
            .intercept({ path: PATH, method: 'GET', query: { cursor: 'c1' } })
            .reply(200, {
                data: [event],
                pagination: { cursor: null, hasMore: false }
            })
        const out = stdout()
        await AuditLogsList.run(['--all', '--json'], process.cwd())
        expect(JSON.parse(joined(out))).toEqual({
            data: [event],
            pagination: { cursor: null, hasMore: false }
        })
    })

    it('rejects --limit above 100 and unknown actions locally', async () => {
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            AuditLogsList.run(['--limit', '101'], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 2 } })
        await expect(
            AuditLogsList.run(['--action', 'nope'], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 2 } })
    })

    it('surfaces an inverted date range with a remediation', async () => {
        mock.get(BASE)
            .intercept({ path: PATH, method: 'GET' })
            .reply(400, {
                error: {
                    code: 'VALIDATION_INVALID_DATE_RANGE',
                    message: 'startDate must not be after endDate'
                }
            })
        stdout()
        const err = vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            AuditLogsList.run([], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 1 } })
        expect(err.mock.calls.map((c) => String(c[0])).join('')).toContain(
            '--start-date is after --end-date'
        )
    })
})
