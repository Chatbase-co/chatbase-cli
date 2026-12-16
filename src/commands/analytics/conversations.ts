import { AnalyticsCommand } from '../../base/analytics-command.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type Row = components['schemas']['ConversationAnalyticsRow']

const COLUMNS: Column[] = [
    { key: 'date', header: 'DATE' },
    { key: 'agentId', header: 'AGENT' },
    { key: 'conversations', header: 'CHATS' },
    { key: 'messages', header: 'MESSAGES' },
    { key: 'escalated', header: 'ESCALATED' },
    { key: 'positive', header: 'POSITIVE' },
    { key: 'negative', header: 'NEGATIVE' },
    { key: 'neutral', header: 'NEUTRAL' },
    { key: 'thumbsUp', header: 'THUMBS UP' },
    { key: 'thumbsDown', header: 'THUMBS DOWN' }
]

/** Nullable numbers render empty, never "null". */
const n = (v: number | null | undefined) => (v == null ? '' : String(v))

export default class AnalyticsConversations extends AnalyticsCommand {
    static override summary = 'Daily chat counts per agent'
    static override description =
        'One row per agent and day with the Chats and Sentiment numbers from the dashboard. Sentiment columns need a plan with advanced analytics and render empty without it. Covers the last 12 months. Analytics endpoints share a limit of 30 calls per 10 seconds per account.' +
        ' Analytics endpoints share a limit of 30 calls per 10 seconds per account.'
    static override examples = [
        '<%= config.bin %> analytics conversations --start-date 2026-12-01 --end-date 2026-12-14',
        '<%= config.bin %> analytics conversations --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json'
    ]
    static override flags = {
        ...AnalyticsCommand.baseFlags,
        ...AnalyticsCommand.timeZoneFlag
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AnalyticsConversations)
        const client = this.apiClient(flags)
        const extra = this.analyticsQuery(flags)
        await this.report<Row>(
            flags,
            (query) =>
                client.GET('/analytics/conversations', {
                    params: { query: { ...query, ...extra } }
                }),
            COLUMNS,
            (r) => ({
                date: r.date,
                agentId: r.agentId,
                conversations: String(r.conversations),
                messages: String(r.messages),
                escalated: String(r.escalated),
                positive: n(r.positive),
                negative: n(r.negative),
                neutral: n(r.neutral),
                thumbsUp: String(r.thumbsUp),
                thumbsDown: String(r.thumbsDown)
            })
        )
    }
}
