import { AnalyticsCommand } from '../../base/analytics-command.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type Row = components['schemas']['HelpdeskAnalyticsRow']

const COLUMNS: Column[] = [
    { key: 'date', header: 'DATE' },
    { key: 'agentId', header: 'AGENT' },
    { key: 'ticketsCreated', header: 'CREATED' },
    { key: 'ticketsSolved', header: 'SOLVED' },
    { key: 'ticketsUnsolved', header: 'UNSOLVED' },
    { key: 'agentRepliesSent', header: 'REPLIES' },
    { key: 'medianFirstResponseSeconds', header: 'FIRST RESPONSE (S)' },
    { key: 'medianResponseSeconds', header: 'RESPONSE (S)' },
    { key: 'medianTimeToCloseSeconds', header: 'TIME TO CLOSE (S)' },
    { key: 'firstContactResolved', header: 'FCR' }
]

/** Nullable numbers render empty, never "null". */
const n = (v: number | null | undefined) => (v == null ? '' : String(v))

export default class AnalyticsHelpdesk extends AnalyticsCommand {
    static override summary = 'Helpdesk overview numbers per agent and day'
    static override description =
        'Tickets, replies, response times (seconds), satisfaction and first contact resolution per agent and UTC day. Agents without Helpdesk are skipped, unless named in --agent-id, which fails with HELPDESK_NOT_ENABLED. Use --json for ratings and survey counts.' +
        ' Analytics endpoints share a limit of 30 calls per 10 seconds per account.'
    static override examples = [
        '<%= config.bin %> analytics helpdesk --start-date 2026-12-01 --end-date 2026-12-14',
        '<%= config.bin %> analytics helpdesk --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json'
    ]
    static override flags = {
        ...AnalyticsCommand.baseFlags
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AnalyticsHelpdesk)
        const client = this.apiClient(flags)
        const extra = this.analyticsQuery(flags)
        await this.report<Row>(
            flags,
            (query) =>
                client.GET('/analytics/helpdesk', {
                    params: { query: { ...query, ...extra } }
                }),
            COLUMNS,
            (r) => ({
                date: r.date,
                agentId: r.agentId,
                ticketsCreated: String(r.ticketsCreated),
                ticketsSolved: String(r.ticketsSolved),
                ticketsUnsolved: String(r.ticketsUnsolved),
                agentRepliesSent: String(r.agentRepliesSent),
                medianFirstResponseSeconds: n(r.medianFirstResponseSeconds),
                medianResponseSeconds: n(r.medianResponseSeconds),
                medianTimeToCloseSeconds: n(r.medianTimeToCloseSeconds),
                firstContactResolved: String(r.firstContactResolved)
            })
        )
    }
}
