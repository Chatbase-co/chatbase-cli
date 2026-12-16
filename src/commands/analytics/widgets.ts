import { AnalyticsCommand } from '../../base/analytics-command.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type Row = components['schemas']['WidgetAnalyticsRow']

const COLUMNS: Column[] = [
    { key: 'date', header: 'DATE' },
    { key: 'agentId', header: 'AGENT' },
    { key: 'widgetId', header: 'WIDGET' },
    { key: 'trackingId', header: 'TRACKING ID' },
    { key: 'appearances', header: 'APPEARANCES' },
    { key: 'impressions', header: 'IMPRESSIONS' },
    { key: 'interactions', header: 'INTERACTIONS' }
]

export default class AnalyticsWidgets extends AnalyticsCommand {
    static override summary =
        'Widget appearances, impressions, and interactions'
    static override description =
        'Returns Widget appearances, impressions and interactions per agent, day, Widget and tracked element, as in the dashboard Widgets page. Requires a plan with advanced analytics. Covers the last 12 months.' +
        ' Analytics endpoints share a limit of 30 calls per 10 seconds per account.'
    static override examples = [
        '<%= config.bin %> analytics widgets --start-date 2026-12-01 --end-date 2026-12-14',
        '<%= config.bin %> analytics widgets --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json'
    ]
    static override flags = {
        ...AnalyticsCommand.baseFlags,
        ...AnalyticsCommand.timeZoneFlag
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AnalyticsWidgets)
        const client = this.apiClient(flags)
        const extra = this.analyticsQuery(flags)
        await this.report<Row>(
            flags,
            (query) =>
                client.GET('/analytics/widgets', {
                    params: { query: { ...query, ...extra } }
                }),
            COLUMNS,
            (r) => ({
                date: r.date,
                agentId: r.agentId,
                widgetId: r.widgetId,
                trackingId: r.trackingId ?? '',
                appearances: String(r.appearances),
                impressions: String(r.impressions),
                interactions: String(r.interactions)
            })
        )
    }
}
