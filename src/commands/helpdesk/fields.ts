import { AgentCommand } from '../../base/agent-command.js'
import { throwIfError } from '../../client/client.js'
import type { components } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type TicketField = components['schemas']['TicketField']

const COLUMNS: Column[] = [
    { key: 'id', header: 'ID' },
    { key: 'label', header: 'LABEL' },
    { key: 'type', header: 'TYPE' },
    { key: 'list', header: 'LIST' },
    { key: 'options', header: 'OPTIONS' }
]

export default class HelpdeskFields extends AgentCommand {
    static override description =
        'List custom ticket fields (and select options) usable as customFields keys'
    static override examples = ['<%= config.bin %> helpdesk fields -a agt_123']
    static override flags = { ...AgentCommand.baseFlags }

    async run(): Promise<void> {
        const { flags } = await this.parse(HelpdeskFields)
        const client = this.apiClient(flags)
        const agentId = await this.agentId(flags, client)
        const { data, error, response } = await client.GET(
            '/agents/{agentId}/helpdesk/ticket-fields',
            { params: { path: { agentId } } }
        )
        throwIfError(response, error)
        // TicketFieldList is a bare array, not wrapped in {data, pagination}.
        const fields = (data ?? []) as TicketField[]
        const rows = fields.map((f) => ({
            id: f.id,
            label: f.internalLabel,
            type: f.type,
            list: f.isList ? 'yes' : 'no',
            options: f.options
                .map((o) => `${o.internalLabel} (${o.id})`)
                .join(', ')
        }))
        this.printData(flags, data, rows, COLUMNS)
    }
}
