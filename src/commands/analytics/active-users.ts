import { AnalyticsCommand } from '../../base/analytics-command.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type Row = components['schemas']['ActiveUserAnalyticsRow']

const COLUMNS: Column[] = [
    { key: 'date', header: 'DATE' },
    { key: 'agentId', header: 'AGENT' },
    { key: 'dailyActiveUsers', header: 'DAILY' },
    { key: 'weeklyActiveUsers', header: 'WEEKLY' }
]

export default class AnalyticsActiveUsers extends AnalyticsCommand {
    static override summary = 'Daily and weekly active users per agent'
    static override description =
        'Returns daily and weekly active users per agent and UTC day, as in the dashboard Active users card. Anonymous visitors count by device.' +
        ' Analytics endpoints share a limit of 30 calls per 10 seconds per account.'
    static override examples = [
        '<%= config.bin %> analytics active-users --start-date 2026-12-01 --end-date 2026-12-14',
        '<%= config.bin %> analytics active-users --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json'
    ]
    static override flags = {
        ...AnalyticsCommand.baseFlags
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AnalyticsActiveUsers)
        const client = this.apiClient(flags)
        const extra = this.analyticsQuery(flags)
        await this.report<Row>(
            flags,
            (query) =>
                client.GET('/analytics/active-users', {
                    params: { query: { ...query, ...extra } }
                }),
            COLUMNS,
            (r) => ({
                date: r.date,
                agentId: r.agentId,
                dailyActiveUsers: String(r.dailyActiveUsers),
                weeklyActiveUsers: String(r.weeklyActiveUsers)
            })
        )
    }
}
