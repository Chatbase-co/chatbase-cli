import { AnalyticsCommand } from '../../base/analytics-command.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type Row = components['schemas']['TopicAnalyticsRow']

const COLUMNS: Column[] = [
    { key: 'date', header: 'DATE' },
    { key: 'agentId', header: 'AGENT' },
    { key: 'topic', header: 'TOPIC' },
    { key: 'subtopic', header: 'SUBTOPIC' },
    { key: 'conversations', header: 'CHATS' }
]

export default class AnalyticsTopics extends AnalyticsCommand {
    static override summary =
        'Conversations per agent, day, topic, and subtopic'
    static override description =
        'One row per topic and one per subtopic, per agent and UTC day, as in the dashboard Topics page. Topics are labeled overnight, so the latest day can be missing. Requires a plan with advanced analytics.' +
        ' Analytics endpoints share a limit of 30 calls per 10 seconds per account.'
    static override examples = [
        '<%= config.bin %> analytics topics --start-date 2026-12-01 --end-date 2026-12-14',
        '<%= config.bin %> analytics topics --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json'
    ]
    static override flags = {
        ...AnalyticsCommand.baseFlags
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AnalyticsTopics)
        const client = this.apiClient(flags)
        const extra = this.analyticsQuery(flags)
        await this.report<Row>(
            flags,
            (query) =>
                client.GET('/analytics/topics', {
                    params: { query: { ...query, ...extra } }
                }),
            COLUMNS,
            (r) => ({
                date: r.date,
                agentId: r.agentId,
                topic: r.topic,
                subtopic: r.subtopic ?? '',
                conversations: String(r.conversations)
            })
        )
    }
}
