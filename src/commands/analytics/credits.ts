import { AnalyticsCommand } from '../../base/analytics-command.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type Row = components['schemas']['CreditAnalyticsRow']

const COLUMNS: Column[] = [
    { key: 'date', header: 'DATE' },
    { key: 'agentId', header: 'AGENT' },
    { key: 'credits', header: 'CREDITS' }
]

export default class AnalyticsCredits extends AnalyticsCommand {
    static override summary = 'Message credits used per agent and day'
    static override description =
        'Returns message credits used per agent and UTC day, as on the Usage page. Days with no usage have no row.' +
        ' Analytics endpoints share a limit of 30 calls per 10 seconds per account.'
    static override examples = [
        '<%= config.bin %> analytics credits --start-date 2026-12-01 --end-date 2026-12-14',
        '<%= config.bin %> analytics credits --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json'
    ]
    static override flags = {
        ...AnalyticsCommand.baseFlags
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AnalyticsCredits)
        const client = this.apiClient(flags)
        const extra = this.analyticsQuery(flags)
        await this.report<Row>(
            flags,
            (query) =>
                client.GET('/analytics/credits', {
                    params: { query: { ...query, ...extra } }
                }),
            COLUMNS,
            (r) => ({
                date: r.date,
                agentId: r.agentId,
                credits: String(r.credits)
            })
        )
    }
}
