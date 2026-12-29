import { AgentCommand } from '../../../base/agent-command.js'
import { throwIfError } from '../../../client/client.js'
import type { Column } from '../../../output/render.js'

const COLUMNS: Column[] = [
    { key: 'name', header: 'NAME' },
    { key: 'startDate', header: 'START' },
    { key: 'endDate', header: 'END' },
    { key: 'yearly', header: 'YEARLY' },
    { key: 'hours', header: 'HOURS' },
    { key: 'teams', header: 'TEAMS' }
]

export default class HelpdeskBusinessHoursExceptions extends AgentCommand {
    static override summary = 'List holidays and business-hours exceptions'
    static override description =
        'Holidays and exceptions that change the weekly hours. When two ' +
        'cover the same date for a team, the first one applies. An empty ' +
        'HOURS means closed; TEAMS "all" applies to every team and to ' +
        'tickets with no team. `status` and `upcoming` already apply these.'
    static override examples = [
        '<%= config.bin %> helpdesk business-hours exceptions -a agt_123'
    ]
    static override flags = { ...AgentCommand.baseFlags }

    async run(): Promise<void> {
        const { flags } = await this.parse(HelpdeskBusinessHoursExceptions)
        const client = this.apiClient(flags)
        const agentId = await this.agentId(flags, client)
        const { data, error, response } = await client.GET(
            '/agents/{agentId}/helpdesk/business-hours/exceptions',
            { params: { path: { agentId } } }
        )
        throwIfError(response, error)
        const rows = (data?.exceptions ?? []).map((e) => ({
            name: e.name,
            startDate: e.startDate,
            endDate: e.endDate,
            yearly: e.isRepeatedYearly ? 'yes' : '',
            hours: e.hours.map((h) => `${h.startTime}-${h.endTime}`).join(', '),
            teams: e.teamIds === null ? 'all' : e.teamIds.join(',')
        }))
        this.printData(flags, data, rows, COLUMNS)
    }
}
