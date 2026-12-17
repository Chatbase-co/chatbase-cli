import { Args, Flags } from '@oclif/core'
import { AgentCommand } from '../../base/agent-command.js'
import { throwIfError } from '../../client/client.js'
import { UsageError } from '../../errors/errors.js'
import type { components } from '../../generated/api.js'

type MergeTicketBody = components['schemas']['MergeTicketBody']

export default class TicketsMerge extends AgentCommand {
    static override description =
        'Merge a ticket into another open ticket of the same customer (cannot be undone). ' +
        'Only email, API, agent-created and Chat Bubble tickets, or two tickets on the same messaging channel, can be merged.'
    static override examples = [
        '<%= config.bin %> tickets merge 42 --into 120 --confirm 42 -a agt_123',
        '<%= config.bin %> tickets merge 42 --into 120 --confirm 42 --agent-email sam@example.com -a agt_123'
    ]
    static override args = {
        ticketNumber: Args.integer({
            required: true,
            description: 'Number of the ticket to merge (it gets closed)',
            max: 2147483647
        })
    }
    static override flags = {
        ...AgentCommand.baseFlags,
        into: Flags.integer({
            description:
                'Number of the ticket to merge into; must be open and belong to the same customer',
            required: true,
            min: 1
        }),
        confirm: Flags.integer({
            description:
                'Confirm by repeating the number of the ticket to merge (required in scripts and CI)'
        }),
        'agent-email': Flags.string({
            description:
                'Attribute the merge to the account member with this email; omitted or unknown = system change'
        })
    }

    async run(): Promise<void> {
        const { args, flags } = await this.parse(TicketsMerge)
        if (flags.confirm !== args.ticketNumber) {
            if (flags.confirm !== undefined)
                throw new UsageError(
                    `--confirm value does not match ${args.ticketNumber}.`
                )
            if (!process.stdin.isTTY || flags['no-input']) {
                throw new UsageError(
                    `Merging a ticket is permanent. Re-run with --confirm ${args.ticketNumber}`
                )
            }
            const { input } = await import('@inquirer/prompts')
            const typed = await input({
                message: `Type ${args.ticketNumber} to confirm merging it into ${flags.into}:`
            })
            if (typed.trim() !== String(args.ticketNumber))
                throw new UsageError('Confirmation did not match; aborted.')
        }
        const body: MergeTicketBody = {
            targetTicketNumber: flags.into,
            ...(flags['agent-email'] && { agentEmail: flags['agent-email'] })
        }
        const client = this.apiClient(flags)
        const agentId = await this.agentId(flags, client)
        const { data, error, response } = await client.POST(
            '/agents/{agentId}/helpdesk/tickets/{ticketNumber}/merge',
            {
                params: {
                    path: { agentId, ticketNumber: args.ticketNumber }
                },
                body
            }
        )
        throwIfError(response, error)
        if (flags.json) {
            process.stdout.write(`${JSON.stringify(data, null, 2)}\n`)
        } else {
            this.success(
                flags,
                `Merged ticket ${args.ticketNumber} into ${flags.into}`
            )
        }
    }
}
