import { Args, Flags } from '@oclif/core'
import { AgentCommand } from '../../base/agent-command.js'
import { bodyFieldFlags } from '../../base/base-command.js'
import { readBodyData } from '../../base/body-input.js'
import { parseCustomFields } from '../../base/custom-fields.js'
import { throwIfError } from '../../client/client.js'
import type { components } from '../../generated/api.js'

type UpdateTicketBody = components['schemas']['UpdateTicketBody']

export default class TicketsUpdate extends AgentCommand {
    static override description =
        "Update a ticket's status, assignee, team, priority, tags, and/or custom fields"
    static override examples = [
        '<%= config.bin %> tickets update 42 --data \'{"statusCategory":"closed"}\' -a agt_123',
        '<%= config.bin %> tickets update 42 --priority urgent -a agt_123',
        '<%= config.bin %> tickets update 42 --data \'{"statusCategory":"closed","agentEmail":"sam@example.com"}\' -a agt_123'
    ]
    static override args = {
        ticketNumber: Args.integer({
            required: true,
            description: 'Ticket number'
        })
    }
    static override flags = {
        ...AgentCommand.baseFlags,
        ...bodyFieldFlags,
        priority: Flags.string({
            description: 'New ticket priority. Pass "none" to clear it.',
            options: ['none', 'low', 'normal', 'high', 'urgent']
        }),
        'add-tag': Flags.string({
            description: 'Name of a tag to add (repeatable, max 20)',
            multiple: true
        }),
        'remove-tag': Flags.string({
            description: 'Name of a tag to remove (repeatable, max 20)',
            multiple: true
        }),
        'custom-field': Flags.string({
            description:
                'Custom field as key=value, key being a field id or name (repeatable; string values only, use --data for numbers, booleans, lists, or null to clear). See `chatbase helpdesk fields`',
            multiple: true
        }),
        data: Flags.string({
            description:
                'JSON body (@file, @-, or inline). Fields: statusId, statusCategory, assigneeId, assigneeEmail, teamId, priority, addTags, removeTags, customFields, agentEmail (attribute the change to this agent; omitted or unknown = system)'
        })
    }

    async run(): Promise<void> {
        const { args, flags } = await this.parse(TicketsUpdate)
        const base = await readBodyData(flags.data, flags.field)
        const customFields = parseCustomFields(
            flags['custom-field'],
            base.customFields
        )
        const body = {
            ...base,
            ...(flags['add-tag'] && { addTags: flags['add-tag'] }),
            ...(flags['remove-tag'] && { removeTags: flags['remove-tag'] }),
            ...(customFields && { customFields }),
            ...(flags.priority && { priority: flags.priority })
        }
        const client = this.apiClient(flags)
        const agentId = await this.agentId(flags, client)
        const { error, response } = await client.PATCH(
            '/agents/{agentId}/helpdesk/tickets/{ticketNumber}',
            {
                params: {
                    path: { agentId, ticketNumber: args.ticketNumber }
                },
                body: body as UpdateTicketBody
            }
        )
        throwIfError(response, error)
        this.success(flags, `Updated ticket ${args.ticketNumber}`)
    }
}
