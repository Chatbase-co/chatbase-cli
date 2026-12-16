import { AnalyticsCommand } from '../../base/analytics-command.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type Row = components['schemas']['HelpdeskOperatorAnalyticsRow']

const COLUMNS: Column[] = [
    { key: 'agentId', header: 'AGENT' },
    { key: 'operatorName', header: 'OPERATOR' },
    { key: 'ticketsSolved', header: 'SOLVED' },
    { key: 'ticketsReplied', header: 'REPLIED' },
    { key: 'repliesSent', header: 'REPLIES' },
    { key: 'surveysAnswered', header: 'SURVEYS' },
    { key: 'medianFirstResponseSeconds', header: 'FIRST RESPONSE (S)' },
    { key: 'medianResponseSeconds', header: 'RESPONSE (S)' },
    { key: 'medianTimeToCloseSeconds', header: 'TIME TO CLOSE (S)' }
]

/** Nullable numbers render empty, never "null". */
const n = (v: number | null | undefined) => (v == null ? '' : String(v))

export default class AnalyticsHelpdeskOperators extends AnalyticsCommand {
    static override summary = 'Helpdesk performance per agent and operator'
    static override description =
        "One row per agent and operator for the whole range, as in the Helpdesk agent performance table. Counts follow each ticket's current assignee; days are UTC. Agents without Helpdesk are skipped, unless named in --agent-id, which fails with HELPDESK_NOT_ENABLED." +
        ' Analytics endpoints share a limit of 30 calls per 10 seconds per account.'
    static override examples = [
        '<%= config.bin %> analytics helpdesk-operators --start-date 2026-12-01 --end-date 2026-12-14',
        '<%= config.bin %> analytics helpdesk-operators --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json'
    ]
    static override flags = {
        ...AnalyticsCommand.baseFlags
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AnalyticsHelpdeskOperators)
        const client = this.apiClient(flags)
        const extra = this.analyticsQuery(flags)
        await this.report<Row>(
            flags,
            (query) =>
                client.GET('/analytics/helpdesk/operators', {
                    params: { query: { ...query, ...extra } }
                }),
            COLUMNS,
            (r) => ({
                agentId: r.agentId,
                operatorName: r.operatorName ?? r.operatorId ?? '',
                ticketsSolved: String(r.ticketsSolved),
                ticketsReplied: String(r.ticketsReplied),
                repliesSent: String(r.repliesSent),
                surveysAnswered: String(r.surveysAnswered),
                medianFirstResponseSeconds: n(r.medianFirstResponseSeconds),
                medianResponseSeconds: n(r.medianResponseSeconds),
                medianTimeToCloseSeconds: n(r.medianTimeToCloseSeconds)
            })
        )
    }
}
