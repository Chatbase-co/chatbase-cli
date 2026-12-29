import { AgentCommand } from '../../../base/agent-command.js'
import { throwIfError } from '../../../client/client.js'
import type { Column } from '../../../output/render.js'

const COLUMNS: Column[] = [
    { key: 'default', header: 'DEFAULT' },
    { key: 'timezone', header: 'TIMEZONE' },
    { key: 'teams', header: 'TEAMS' },
    { key: 'hours', header: 'WEEKLY HOURS' }
]

export default class HelpdeskBusinessHours extends AgentCommand {
    static override summary = 'List the weekly business hours of an agent'
    static override description =
        'Shows the default weekly hours and each set a team uses. Holidays ' +
        'and exceptions are not included, so these hours alone can show a ' +
        'holiday as open: see `helpdesk business-hours exceptions`, or ' +
        '`helpdesk business-hours status` and `upcoming`, which apply them.'
    static override examples = [
        '<%= config.bin %> helpdesk business-hours -a agt_123',
        '<%= config.bin %> helpdesk business-hours -a agt_123 --json'
    ]
    static override flags = { ...AgentCommand.baseFlags }

    async run(): Promise<void> {
        const { flags } = await this.parse(HelpdeskBusinessHours)
        const client = this.apiClient(flags)
        const agentId = await this.agentId(flags, client)
        const { data, error, response } = await client.GET(
            '/agents/{agentId}/helpdesk/business-hours',
            { params: { path: { agentId } } }
        )
        throwIfError(response, error)
        const rows = (data?.businessHours ?? []).map((set) => ({
            default: set.isDefault ? 'yes' : '',
            timezone: set.timezone,
            teams: set.teamIds.join(','),
            hours: set.weeklyHours
                .map((h) => `${h.day.slice(0, 3)} ${h.startTime}-${h.endTime}`)
                .join('; ')
        }))
        this.printData(flags, data, rows, COLUMNS)
    }
}
