import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { MockAgent, setGlobalDispatcher } from 'undici'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import HelpdeskFields from '../../src/commands/helpdesk/fields.js'
import TicketsCreate from '../../src/commands/tickets/create.js'
import TicketsMerge from '../../src/commands/tickets/merge.js'
import TicketsUpdate from '../../src/commands/tickets/update.js'

const BASE = 'https://www.chatbase.co'
let mock: MockAgent

function bodyText(body: unknown): string {
    if (body == null) return ''
    if (typeof body === 'string') return body
    if (body instanceof Uint8Array) return Buffer.from(body).toString('utf8')
    return String(body)
}

beforeEach(() => {
    mock = new MockAgent()
    mock.disableNetConnect()
    setGlobalDispatcher(mock)
    vi.stubEnv('CHATBASE_API_KEY', 'sk-test')
    vi.stubEnv('CHATBASE_AGENT_ID', 'agt_1')
    vi.stubEnv(
        'XDG_CONFIG_HOME',
        fs.mkdtempSync(path.join(os.tmpdir(), 'cb-tsync-'))
    )
})

afterEach(async () => {
    await mock.close()
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
})

describe('chatbase helpdesk fields', () => {
    it('renders fields with their select options', async () => {
        mock.get(BASE)
            .intercept({
                path: '/api/v2/agents/agt_1/helpdesk/ticket-fields',
                method: 'GET'
            })
            .reply(200, [
                {
                    id: 'f_1',
                    internalLabel: 'Reason',
                    externalLabel: 'Reason',
                    type: 'select',
                    isList: false,
                    options: [
                        { id: 'o_1', internalLabel: 'QC', externalLabel: 'QC' },
                        {
                            id: 'o_2',
                            internalLabel: 'Bug',
                            externalLabel: 'Bug'
                        }
                    ]
                }
            ])
        const out = vi.spyOn(process.stdout, 'write').mockReturnValue(true)
        await HelpdeskFields.run(['--plain'], process.cwd())
        expect(out.mock.calls.map((c) => String(c[0])).join('')).toContain(
            'f_1\tReason\tselect\tno\tQC, Bug'
        )
    })

    it('surfaces an API error', async () => {
        mock.get(BASE)
            .intercept({
                path: '/api/v2/agents/agt_1/helpdesk/ticket-fields',
                method: 'GET'
            })
            .reply(404, {
                error: { code: 'AGENT_NOT_FOUND', message: 'Agent not found' }
            })
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(HelpdeskFields.run([], process.cwd())).rejects.toThrow()
    })
})

describe('chatbase tickets merge', () => {
    it('POSTs targetTicketNumber and agentEmail', async () => {
        let sent = ''
        mock.get(BASE)
            .intercept({
                path: '/api/v2/agents/agt_1/helpdesk/tickets/42/merge',
                method: 'POST'
            })
            .reply(200, (opts) => {
                sent = bodyText(opts.body)
                return { ticketNumber: 120, subject: null }
            })
        const err = vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await TicketsMerge.run(
            ['42', '--into', '120', '--agent-email', 'sam@example.com'],
            process.cwd()
        )
        expect(JSON.parse(sent)).toEqual({
            targetTicketNumber: 120,
            agentEmail: 'sam@example.com'
        })
        expect(err.mock.calls.map((c) => String(c[0])).join('')).toContain(
            'Merged ticket 42 into 120'
        )
    })

    it('--json prints the target ticket', async () => {
        mock.get(BASE)
            .intercept({
                path: '/api/v2/agents/agt_1/helpdesk/tickets/42/merge',
                method: 'POST'
            })
            .reply(200, { ticketNumber: 120 })
        const out = vi.spyOn(process.stdout, 'write').mockReturnValue(true)
        await TicketsMerge.run(['42', '--into', '120', '--json'], process.cwd())
        expect(
            JSON.parse(out.mock.calls.map((c) => String(c[0])).join(''))
        ).toEqual({
            ticketNumber: 120
        })
    })

    it('requires --into', async () => {
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(TicketsMerge.run(['42'], process.cwd())).rejects.toThrow()
    })

    it('surfaces TICKET_NOT_FOUND', async () => {
        mock.get(BASE)
            .intercept({
                path: '/api/v2/agents/agt_1/helpdesk/tickets/42/merge',
                method: 'POST'
            })
            .reply(404, {
                error: { code: 'TICKET_NOT_FOUND', message: 'Ticket not found' }
            })
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            TicketsMerge.run(['42', '--into', '120'], process.cwd())
        ).rejects.toThrow()
    })
})

describe('chatbase tickets tags and custom fields', () => {
    it('create sends tags and customFields', async () => {
        let sent = ''
        mock.get(BASE)
            .intercept({
                path: '/api/v2/agents/agt_1/helpdesk/tickets',
                method: 'POST'
            })
            .reply(201, (opts) => {
                sent = bodyText(opts.body)
                return { ticketNumber: 7 }
            })
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        vi.spyOn(process.stdout, 'write').mockReturnValue(true)
        await TicketsCreate.run(
            [
                '--subject',
                'x',
                '--customer-email',
                'a@b.co',
                '--tag',
                'qc_failed',
                '--tag',
                'vip',
                '--custom-field',
                'Reason Of Contact=QC Failed'
            ],
            process.cwd()
        )
        const body = JSON.parse(sent)
        expect(body.tags).toEqual(['qc_failed', 'vip'])
        expect(body.customFields).toEqual({
            'Reason Of Contact': 'QC Failed'
        })
    })

    it('update sends addTags, removeTags and merges customFields from --data', async () => {
        let sent = ''
        mock.get(BASE)
            .intercept({
                path: '/api/v2/agents/agt_1/helpdesk/tickets/42',
                method: 'PATCH'
            })
            .reply(200, (opts) => {
                sent = bodyText(opts.body)
                return {}
            })
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await TicketsUpdate.run(
            [
                '42',
                '--add-tag',
                'a',
                '--remove-tag',
                'b',
                '--data',
                '{"customFields":{"n":1}}',
                '--custom-field',
                'k=v'
            ],
            process.cwd()
        )
        expect(JSON.parse(sent)).toEqual({
            addTags: ['a'],
            removeTags: ['b'],
            customFields: { n: 1, k: 'v' }
        })
    })

    it('rejects a malformed --custom-field', async () => {
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            TicketsUpdate.run(['42', '--custom-field', 'nokey'], process.cwd())
        ).rejects.toThrow(/EXIT: 2/)
    })
})
