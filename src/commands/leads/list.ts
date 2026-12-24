import { Flags } from '@oclif/core'
import { ListCommand } from '../../base/list-command.js'
import { fetchPages } from '../../client/paginate.js'
import type { components, operations } from '../../generated/api.js'
import { type Column, formatEpochSeconds } from '../../output/render.js'

type Query = NonNullable<operations['listLeads']['parameters']['query']>
type Lead = components['schemas']['Lead']

const COLUMNS: Column[] = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'NAME' },
    { key: 'email', header: 'EMAIL' },
    { key: 'phone', header: 'PHONE' },
    { key: 'whatsappUsername', header: 'WHATSAPP' },
    { key: 'profileUrl', header: 'PROFILE' },
    { key: 'conversationId', header: 'CONVERSATION' },
    { key: 'customFields', header: 'FIELDS' },
    { key: 'createdAt', header: 'CREATED' }
]

export default class LeadsList extends ListCommand {
    static override summary = 'List leads collected by an agent'
    static override description =
        'Lists leads newest first, from the Collect Leads action, WhatsApp, ' +
        'Messenger and Instagram. Contact fields are empty when the agent ' +
        'redacts customer data. Collect data submissions are under ' +
        '`chatbase collected-data list`.'
    static override examples = [
        '<%= config.bin %> leads list -a agt_123',
        '<%= config.bin %> leads list -a agt_123 --start-date 2026-11-01 --end-date 2026-11-30',
        '<%= config.bin %> leads list -a agt_123 --all --json'
    ]
    static override flags = {
        ...ListCommand.baseFlags,
        // Day-boundary semantics belong to the API, so dates pass through unparsed.
        'start-date': Flags.string({
            description:
                'Created after this YYYY-MM-DD date (UTC) or ISO 8601 date-time'
        }),
        'end-date': Flags.string({
            description:
                'Created before this YYYY-MM-DD date (UTC, day included) or ISO 8601 date-time'
        })
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(LeadsList)
        const client = this.apiClient(flags)
        const agentId = await this.agentId(flags, client)

        const filters: Query = {}
        if (flags['start-date']) filters.startDate = flags['start-date']
        if (flags['end-date']) filters.endDate = flags['end-date']

        const { pages, items } = await fetchPages<Lead>(
            (query) =>
                client.GET('/agents/{agentId}/leads', {
                    params: {
                        path: { agentId },
                        query: { ...query, ...filters }
                    }
                }),
            { limit: flags.limit, cursor: flags.cursor, all: flags.all }
        )

        const formatTimestamp =
            this.mode(flags) === 'pretty'
                ? formatEpochSeconds
                : (v: unknown) => String(v ?? '')
        const rows = items.map((l) => ({
            id: String(l.id),
            name: l.name ?? '',
            email: l.email ?? '',
            phone: l.phone ?? '',
            whatsappUsername: l.whatsappUsername ?? '',
            profileUrl: l.profileUrl ?? '',
            conversationId: l.conversationId ?? '',
            customFields: l.customFields ? JSON.stringify(l.customFields) : '',
            createdAt: formatTimestamp(l.createdAt)
        }))
        const last = pages.at(-1)
        // --json must stay the raw API shape even when --all merges pages
        const raw =
            pages.length === 1
                ? pages[0]
                : { data: items, pagination: last?.pagination }
        this.printData(flags, raw, rows, COLUMNS)
        if (!flags.all && last?.pagination.hasMore && last.pagination.cursor) {
            this.note(
                flags,
                `More results: rerun with --cursor ${last.pagination.cursor} and the same filters (or use --all)`
            )
        }
    }
}
