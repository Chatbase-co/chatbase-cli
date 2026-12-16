import { AnalyticsCommand } from '../../base/analytics-command.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type Row = components['schemas']['HelpdeskChannelAnalyticsRow']

const COLUMNS: Column[] = [
    { key: 'agentId', header: 'AGENT' },
    { key: 'channel', header: 'CHANNEL' },
    { key: 'tickets', header: 'TICKETS' }
]

export default class AnalyticsHelpdeskChannels extends AnalyticsCommand {
    static override summary = 'Helpdesk tickets created per agent and channel'
    static override description =
        'Tickets created per agent and channel for the whole range, as in the Helpdesk By channel card; days are UTC. Agents without Helpdesk are skipped, unless named in --agent-id, which fails with HELPDESK_NOT_ENABLED.' +
        ' Analytics endpoints share a limit of 30 calls per 10 seconds per account.'
    static override examples = [
        '<%= config.bin %> analytics helpdesk-channels --start-date 2026-12-01 --end-date 2026-12-14',
        '<%= config.bin %> analytics helpdesk-channels --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json'
    ]
    static override flags = {
        ...AnalyticsCommand.baseFlags
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AnalyticsHelpdeskChannels)
        const client = this.apiClient(flags)
        const extra = this.analyticsQuery(flags)
        await this.report<Row>(
            flags,
            (query) =>
                client.GET('/analytics/helpdesk/channels', {
                    params: { query: { ...query, ...extra } }
                }),
            COLUMNS,
            (r) => ({
                agentId: r.agentId,
                channel: r.channel,
                tickets: String(r.tickets)
            })
        )
    }
}
