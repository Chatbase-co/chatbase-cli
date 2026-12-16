import { AnalyticsCommand } from '../../base/analytics-command.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type Row = components['schemas']['ConversationBreakdownRow']

const COLUMNS: Column[] = [
    { key: 'date', header: 'DATE' },
    { key: 'agentId', header: 'AGENT' },
    { key: 'dimension', header: 'DIMENSION' },
    { key: 'value', header: 'VALUE' },
    { key: 'conversations', header: 'CHATS' }
]

export default class AnalyticsBreakdowns extends AnalyticsCommand {
    static override summary =
        'Conversations per agent, day, and channel, country, or Action'
    static override description =
        'Returns conversations per agent, day and dimension (channel, country or Action), as in the dashboard Chats cards. Covers the last 12 months.' +
        ' Analytics endpoints share a limit of 30 calls per 10 seconds per account.'
    static override examples = [
        '<%= config.bin %> analytics breakdowns --start-date 2026-12-01 --end-date 2026-12-14',
        '<%= config.bin %> analytics breakdowns --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json'
    ]
    static override flags = {
        ...AnalyticsCommand.baseFlags,
        ...AnalyticsCommand.timeZoneFlag
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AnalyticsBreakdowns)
        const client = this.apiClient(flags)
        const extra = this.analyticsQuery(flags)
        await this.report<Row>(
            flags,
            (query) =>
                client.GET('/analytics/conversation-breakdowns', {
                    params: { query: { ...query, ...extra } }
                }),
            COLUMNS,
            (r) => ({
                date: r.date,
                agentId: r.agentId,
                dimension: r.dimension,
                value: r.value,
                conversations: String(r.conversations)
            })
        )
    }
}
