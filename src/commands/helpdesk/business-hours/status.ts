import { Flags } from '@oclif/core'
import { AgentCommand } from '../../../base/agent-command.js'
import { throwIfError } from '../../../client/client.js'
import { UsageError } from '../../../errors/errors.js'
import type { Column } from '../../../output/render.js'

const COLUMNS: Column[] = [
    { key: 'open', header: 'OPEN' },
    { key: 'checkedAt', header: 'CHECKED AT' },
    { key: 'timezone', header: 'TIMEZONE' },
    { key: 'opensAt', header: 'OPENS AT' },
    { key: 'closesAt', header: 'CLOSES AT' }
]

export default class HelpdeskBusinessHoursStatus extends AgentCommand {
    static override summary = 'Show whether support is open right now'
    static override description =
        'Whether support is open and when that changes, with holidays and ' +
        'exceptions applied. Times are UTC; OPENS AT is empty while open (or ' +
        'if it does not open within 10 years), CLOSES AT is empty while ' +
        'closed (or if it stays open for more than 7 days).'
    static override examples = [
        '<%= config.bin %> helpdesk business-hours status -a agt_123',
        '<%= config.bin %> helpdesk business-hours status -a agt_123 --team-id 3f2c... --at 2026-12-25T10:00:00+01:00'
    ]
    static override flags = {
        ...AgentCommand.baseFlags,
        'team-id': Flags.string({
            description:
                'Use the hours of this team UUID (a team without its own hours follows the default). Omit for the default hours'
        }),
        at: Flags.string({
            description:
                'ISO 8601 time to check, ending in Z or an offset such as +01:00 (year 2000-2999). Omit for now'
        })
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(HelpdeskBusinessHoursStatus)
        if (flags.at && !/(Z|[+-]\d{2}:\d{2})$/i.test(flags.at)) {
            throw new UsageError(
                '--at must end in Z or a UTC offset such as +01:00'
            )
        }
        const client = this.apiClient(flags)
        const agentId = await this.agentId(flags, client)
        const { data, error, response } = await client.GET(
            '/agents/{agentId}/helpdesk/business-hours/status',
            {
                params: {
                    path: { agentId },
                    query: { teamId: flags['team-id'], at: flags.at }
                }
            }
        )
        throwIfError(response, error)
        const row = {
            open: data?.isOpen ? 'yes' : 'no',
            checkedAt: data?.checkedAt ?? '',
            timezone: data?.timezone ?? '',
            opensAt: data?.opensAt ?? '',
            closesAt: data?.closesAt ?? ''
        }
        this.printDetail(flags, data, row, COLUMNS, [
            ['Open', row.open],
            ['Checked at', row.checkedAt],
            ['Timezone', row.timezone],
            ['Opens at', row.opensAt],
            ['Closes at', row.closesAt]
        ])
    }
}
