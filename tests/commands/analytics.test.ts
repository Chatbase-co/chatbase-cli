import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { MockAgent, setGlobalDispatcher } from 'undici'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ActiveUsers from '../../src/commands/analytics/active-users.js'
import Breakdowns from '../../src/commands/analytics/breakdowns.js'
import Conversations from '../../src/commands/analytics/conversations.js'
import Credits from '../../src/commands/analytics/credits.js'
import Helpdesk from '../../src/commands/analytics/helpdesk.js'
import HelpdeskChannels from '../../src/commands/analytics/helpdesk-channels.js'
import HelpdeskOperators from '../../src/commands/analytics/helpdesk-operators.js'
import Topics from '../../src/commands/analytics/topics.js'
import Widgets from '../../src/commands/analytics/widgets.js'

const BASE = 'https://www.chatbase.co'
const WINDOW = ['--start-date', '2026-12-01', '--end-date', '2026-12-14']
const END = { cursor: null, hasMore: false }
let mock: MockAgent

beforeEach(() => {
    mock = new MockAgent()
    mock.disableNetConnect()
    setGlobalDispatcher(mock)
    vi.stubEnv('CHATBASE_API_KEY', 'sk-test')
    vi.stubEnv(
        'XDG_CONFIG_HOME',
        fs.mkdtempSync(path.join(os.tmpdir(), 'cb-analytics-'))
    )
})

afterEach(async () => {
    await mock.close()
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
})

function stdout() {
    return vi.spyOn(process.stdout, 'write').mockReturnValue(true)
}
function joined(spy: ReturnType<typeof stdout>): string {
    return spy.mock.calls.map((c) => String(c[0])).join('')
}

describe('analytics conversations', () => {
    const PATH = '/api/v2/analytics/conversations'
    const row = {
        agentId: 'agt_1',
        date: '2026-12-01',
        conversations: 4,
        messages: 9,
        escalated: 1,
        positive: null,
        negative: null,
        neutral: null,
        thumbsUp: 2,
        thumbsDown: 0
    }

    it('renders rows with nullable sentiment empty', async () => {
        mock.get(BASE)
            .intercept({
                path: PATH,
                method: 'GET',
                query: {
                    startDate: '2026-12-01',
                    endDate: '2026-12-14'
                }
            })
            .reply(200, { data: [row], pagination: END })
        const out = stdout()
        await Conversations.run([...WINDOW, '--plain'], process.cwd())
        const text = joined(out)
        expect(text).toContain('2026-12-01\tagt_1\t4\t9\t1\t\t\t\t2\t0')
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
                    endDate: '2026-12-14',
                    agentId: 'agt_1,agt_2',
                    timeZone: 'America/New_York'
                }
            })
            .reply(200, { data: [row], pagination: END })
        const out = stdout()
        await Conversations.run(
            [
                ...WINDOW,
                '--limit',
                '5',
                '--agent-id',
                'agt_1,agt_2',
                '--time-zone',
                'America/New_York',
                '--json'
            ],
            process.cwd()
        )
        expect(JSON.parse(joined(out)).data).toEqual([row])
    })

    it('--all pages through an empty page while hasMore is true', async () => {
        mock.get(BASE)
            .intercept({
                path: PATH,
                method: 'GET',
                query: { startDate: '2026-12-01', endDate: '2026-12-14' }
            })
            .reply(200, {
                data: [],
                pagination: { cursor: 'c1', hasMore: true }
            })
        mock.get(BASE)
            .intercept({
                path: PATH,
                method: 'GET',
                query: {
                    cursor: 'c1',
                    startDate: '2026-12-01',
                    endDate: '2026-12-14'
                }
            })
            .reply(200, { data: [row], pagination: END })
        const out = stdout()
        await Conversations.run([...WINDOW, '--all', '--json'], process.cwd())
        expect(JSON.parse(joined(out))).toEqual({
            data: [row],
            pagination: END
        })
    })

    it('rejects --limit above 100 and a missing window locally', async () => {
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            Conversations.run([...WINDOW, '--limit', '101'], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 2 } })
        await expect(
            Conversations.run([], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 2 } })
    })

    it('surfaces an API error with its remediation', async () => {
        mock.get(BASE)
            .intercept({
                path: PATH,
                method: 'GET',
                query: {
                    startDate: '2026-12-01',
                    endDate: '2026-12-14'
                }
            })
            .reply(400, {
                error: {
                    code: 'VALIDATION_INVALID_CURSOR',
                    message: 'bad cursor'
                }
            })
        const err = vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            Conversations.run(WINDOW, process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 1 } })
        expect(joined(err)).toContain('VALIDATION_INVALID_CURSOR')
        expect(joined(err)).toContain('--cursor')
    })
})

type Case = {
    name: string
    cmd: { run(argv: string[], root: string): Promise<unknown> }
    path: string
    row: Record<string, unknown>
    expected: string
    tz?: boolean
}

const day = { agentId: 'agt_1', date: '2026-12-01' }
const cases: Case[] = [
    {
        name: 'breakdowns',
        cmd: Breakdowns,
        path: '/api/v2/analytics/conversation-breakdowns',
        tz: true,
        row: {
            ...day,
            dimension: 'channel',
            value: 'WhatsApp',
            conversations: 3
        },
        expected: '2026-12-01\tagt_1\tchannel\tWhatsApp\t3'
    },
    {
        name: 'active-users',
        cmd: ActiveUsers,
        path: '/api/v2/analytics/active-users',
        row: { ...day, dailyActiveUsers: 5, weeklyActiveUsers: 12 },
        expected: '2026-12-01\tagt_1\t5\t12'
    },
    {
        name: 'topics',
        cmd: Topics,
        path: '/api/v2/analytics/topics',
        row: {
            ...day,
            topicId: 't1',
            topic: 'Billing',
            subtopicId: null,
            subtopic: null,
            conversations: 2
        },
        expected: '2026-12-01\tagt_1\tBilling\t\t2'
    },
    {
        name: 'widgets',
        cmd: Widgets,
        path: '/api/v2/analytics/widgets',
        tz: true,
        row: {
            ...day,
            widgetId: 'w1',
            trackingId: null,
            appearances: 10,
            impressions: 8,
            interactions: 3
        },
        expected: '2026-12-01\tagt_1\tw1\t\t10\t8\t3'
    },
    {
        name: 'credits',
        cmd: Credits,
        path: '/api/v2/analytics/credits',
        row: { ...day, credits: 12.5 },
        expected: '2026-12-01\tagt_1\t12.5'
    },
    {
        name: 'helpdesk',
        cmd: Helpdesk,
        path: '/api/v2/analytics/helpdesk',
        row: {
            ...day,
            ticketsCreated: 5,
            ticketsSolved: 3,
            ticketsUnsolved: 2,
            agentRepliesSent: 7,
            medianFirstResponseSeconds: 60,
            medianResponseSeconds: null,
            medianTimeToCloseSeconds: null,
            firstContactResolved: 1
        },
        expected: '2026-12-01\tagt_1\t5\t3\t2\t7\t60\t\t\t1'
    },
    {
        name: 'helpdesk-operators',
        cmd: HelpdeskOperators,
        path: '/api/v2/analytics/helpdesk/operators',
        row: {
            agentId: 'agt_1',
            operatorId: null,
            operatorName: null,
            ticketsSolved: 3,
            ticketsReplied: 4,
            repliesSent: 9,
            surveysAnswered: 1,
            medianFirstResponseSeconds: null,
            medianResponseSeconds: 30,
            medianTimeToCloseSeconds: null
        },
        expected: 'agt_1\t\t3\t4\t9\t1\t\t30\t'
    },
    {
        name: 'helpdesk-channels',
        cmd: HelpdeskChannels,
        path: '/api/v2/analytics/helpdesk/channels',
        row: { agentId: 'agt_1', channel: 'email', tickets: 6 },
        expected: 'agt_1\temail\t6'
    }
]

describe.each(cases)('analytics $name', (c) => {
    const query = { startDate: '2026-12-01', endDate: '2026-12-14' }

    it('renders rows, nullable fields empty', async () => {
        mock.get(BASE)
            .intercept({ path: c.path, method: 'GET', query })
            .reply(200, { data: [c.row], pagination: END })
        const out = stdout()
        await c.cmd.run([...WINDOW, '--plain'], process.cwd())
        const text = joined(out)
        expect(text).toContain(c.expected)
        expect(text).not.toContain('null')
    })

    it('sends params under spec names and passes --json through', async () => {
        mock.get(BASE)
            .intercept({
                path: c.path,
                method: 'GET',
                query: {
                    ...query,
                    agentId: 'agt_1',
                    limit: '10',
                    cursor: 'c0',
                    ...(c.tz ? { timeZone: 'UTC' } : {})
                }
            })
            .reply(200, { data: [c.row], pagination: END })
        const out = stdout()
        await c.cmd.run(
            [
                ...WINDOW,
                '--agent-id',
                'agt_1',
                '--limit',
                '10',
                '--cursor',
                'c0',
                ...(c.tz ? ['--time-zone', 'UTC'] : []),
                '--json'
            ],
            process.cwd()
        )
        expect(JSON.parse(joined(out)).data).toEqual([c.row])
    })

    it('hints at the cursor when more pages remain', async () => {
        mock.get(BASE)
            .intercept({ path: c.path, method: 'GET', query })
            .reply(200, {
                data: [],
                pagination: { cursor: 'next', hasMore: true }
            })
        const err = vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        stdout()
        await c.cmd.run(WINDOW, process.cwd())
        expect(joined(err)).toContain('--cursor next')
    })

    it('rejects --limit above 100 locally', async () => {
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            c.cmd.run([...WINDOW, '--limit', '101'], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 2 } })
    })
})

describe('analytics helpdesk errors', () => {
    it('surfaces HELPDESK_NOT_ENABLED', async () => {
        mock.get(BASE)
            .intercept({
                path: '/api/v2/analytics/helpdesk',
                method: 'GET',
                query: {
                    startDate: '2026-12-01',
                    endDate: '2026-12-14',
                    agentId: 'agt_1'
                }
            })
            .reply(403, {
                error: {
                    code: 'HELPDESK_NOT_ENABLED',
                    message: 'Helpdesk is not enabled'
                }
            })
        const err = vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            Helpdesk.run([...WINDOW, '--agent-id', 'agt_1'], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 1 } })
        expect(joined(err)).toContain('HELPDESK_NOT_ENABLED')
    })
})
