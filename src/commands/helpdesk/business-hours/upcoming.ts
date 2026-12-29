import { Flags } from '@oclif/core'
import { AgentCommand } from '../../../base/agent-command.js'
import { throwIfError } from '../../../client/client.js'
import type { Column } from '../../../output/render.js'

const COLUMNS: Column[] = [
    { key: 'date', header: 'DATE' },
    { key: 'hours', header: 'HOURS' },
    { key: 'exception', header: 'EXCEPTION' }
]

export default class HelpdeskBusinessHoursUpcoming extends AgentCommand {
    static override summary = 'Show the hours of each upcoming day'
    static override description =
        'The hours of each day starting today, with holidays and exceptions ' +
        'applied. Dates are in the business-hours timezone. Closed days are ' +
        'included with empty HOURS; EXCEPTION names the holiday that sets ' +
        'the day, if any.'
    static override examples = [
        '<%= config.bin %> helpdesk business-hours upcoming -a agt_123',
        '<%= config.bin %> helpdesk business-hours upcoming -a agt_123 --day-count 30 --team-id 3f2c...'
    ]
    static override flags = {
        ...AgentCommand.baseFlags,
        'team-id': Flags.string({
            description:
                'Use the hours of this team UUID (a team without its own hours follows the default). Omit for the default hours'
        }),
        'day-count': Flags.integer({
            description: 'Number of days to return, starting today',
            min: 1,
            max: 90,
            default: 7
        })
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(HelpdeskBusinessHoursUpcoming)
        const client = this.apiClient(flags)
        const agentId = await this.agentId(flags, client)
        const { data, error, response } = await client.GET(
            '/agents/{agentId}/helpdesk/business-hours/upcoming',
            {
                params: {
                    path: { agentId },
                    query: {
                        teamId: flags['team-id'],
                        dayCount: flags['day-count']
                    }
                }
            }
        )
        throwIfError(response, error)
        const rows = (data?.days ?? []).map((d) => ({
            date: d.date,
            hours: d.hours.map((h) => `${h.startTime}-${h.endTime}`).join(', '),
            exception: d.exceptionName ?? ''
        }))
        this.printData(flags, data, rows, COLUMNS)
    }
}
