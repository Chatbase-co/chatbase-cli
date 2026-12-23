import { Flags } from '@oclif/core'
import { AgentCommand } from '../../base/agent-command.js'
import { bodyFieldFlags } from '../../base/base-command.js'
import { readBodyData } from '../../base/body-input.js'
import { parseCustomFields } from '../../base/custom-fields.js'
import { throwIfError } from '../../client/client.js'
import type { components } from '../../generated/api.js'

type CreateTicketBody = components['schemas']['CreateTicketBody']

export default class TicketsCreate extends AgentCommand {
    static override description = 'Create a helpdesk ticket'
    static override examples = [
        '<%= config.bin %> tickets create --subject "Export failing" -f description="Customer cannot export." --customer-email jane@example.com -a agt_123',
        '<%= config.bin %> tickets create --subject "Export failing" --data \'{"description":"Customer cannot export.","customer":{"email":"jane@example.com"}}\' -a agt_123'
    ]
    static override flags = {
        ...AgentCommand.baseFlags,
        ...bodyFieldFlags,
        subject: Flags.string({ description: 'Ticket subject' }),
        'customer-email': Flags.string({
            description:
                'Customer email — builds the required customer object (alternative to customer in --data)'
        }),
        'customer-name': Flags.string({
            description:
                'Customer display name, used only when the email creates a new customer record',
            dependsOn: ['customer-email']
        }),
        priority: Flags.string({
            description: 'Ticket priority (defaults to none when omitted)',
            options: ['none', 'low', 'normal', 'high', 'urgent']
        }),
        tag: Flags.string({
            description: 'Name of an existing tag to add (repeatable, max 20)',
            multiple: true
        }),
        'custom-field': Flags.string({
            description:
                'Custom field as key=value, key being a field id or name (repeatable; string values only, use --data for numbers, booleans, lists). See `chatbase helpdesk fields`',
            multiple: true
        }),
        note: Flags.boolean({
            description:
                'Open the ticket with the description as an internal note (never sent to the customer) instead of a customer message. Needs --note-author-id or --note-author-email',
            relationships: [
                {
                    type: 'some',
                    flags: ['note-author-id', 'note-author-email']
                }
            ]
        }),
        'note-author-id': Flags.string({
            description:
                'Platform user id of the team member who wrote the note (with --note; exclusive with --note-author-email)',
            exclusive: ['note-author-email'],
            dependsOn: ['note']
        }),
        'note-author-email': Flags.string({
            description:
                'Email of the team member who wrote the note (with --note; exclusive with --note-author-id)',
            exclusive: ['note-author-id'],
            dependsOn: ['note']
        }),
        data: Flags.string({
            description:
                'JSON body (@file, @-, or inline). Fields: subject, description, descriptionType, descriptionAuthorId, descriptionAuthorEmail, customer, statusId, statusCategory, assigneeId, assigneeEmail, teamId, priority, tags, customFields'
        })
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(TicketsCreate)
        const customerEmail = flags['customer-email']
        const base = await readBodyData(flags.data, flags.field)
        const customFields = parseCustomFields(
            flags['custom-field'],
            base.customFields
        )
        const body = {
            ...base,
            ...(flags.tag && { tags: flags.tag }),
            ...(customFields && { customFields }),
            ...(flags.subject && { subject: flags.subject }),
            ...(flags.note && { descriptionType: 'note' }),
            ...(flags['note-author-id'] && {
                descriptionAuthorId: flags['note-author-id']
            }),
            ...(flags['note-author-email'] && {
                descriptionAuthorEmail: flags['note-author-email']
            }),
            ...(flags.priority && { priority: flags.priority }),
            ...(customerEmail && {
                customer: {
                    email: customerEmail,
                    ...(flags['customer-name'] && {
                        name: flags['customer-name']
                    })
                }
            })
        }
        const client = this.apiClient(flags)
        const agentId = await this.agentId(flags, client)
        const { data, error, response } = await client.POST(
            '/agents/{agentId}/helpdesk/tickets',
            {
                params: { path: { agentId } },
                body: body as CreateTicketBody
            }
        )
        throwIfError(response, error)
        const ticketNumber = (data as { ticketNumber: number }).ticketNumber
        if (flags.json) {
            process.stdout.write(`${JSON.stringify(data, null, 2)}\n`)
        } else {
            this.success(flags, `Created ticket ${ticketNumber}`)
            process.stdout.write(`${ticketNumber}\n`)
        }
    }
}
