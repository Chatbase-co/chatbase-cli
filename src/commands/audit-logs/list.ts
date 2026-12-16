import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base/base-command.js'
import { fetchPages } from '../../client/paginate.js'
import type { components, operations } from '../../generated/api.js'
import type { Column } from '../../output/render.js'

type AuditLog = components['schemas']['AuditLog']
type Query = NonNullable<operations['listAuditLogs']['parameters']['query']>

const ACTIONS = [
    'create',
    'update',
    'delete',
    'send',
    'cancel',
    'regenerate',
    'verify',
    'transfer',
    'run',
    'restore',
    'view',
    'retry',
    'export',
    'sign_in',
    'join'
] as const satisfies readonly NonNullable<Query['action']>[]

const ENTITY_TYPES = [
    'agent',
    'action',
    'procedure',
    'widget',
    'integration',
    'channel',
    'conversation',
    'source',
    'campaign',
    'contact',
    'company',
    'hipaa_webhook',
    'audit_log_webhook',
    'connected_app',
    'usage_alert',
    'scheduled_report',
    'member',
    'api_key',
    'billing',
    'helpdesk',
    'help_page',
    'data_field',
    'test',
    'mission',
    'ticket',
    'lead',
    'data_submission'
] as const satisfies readonly NonNullable<Query['entityType']>[]

const COLUMNS: Column[] = [
    { key: 'createdAt', header: 'CREATED' },
    { key: 'action', header: 'ACTION' },
    { key: 'entityType', header: 'ENTITY' },
    { key: 'entityId', header: 'ENTITY ID' },
    { key: 'actor', header: 'ACTOR' },
    { key: 'id', header: 'ID' }
]

export default class AuditLogsList extends BaseCommand {
    static override summary = 'List the account’s audit log events'
    static override description =
        'Newest first: SSO sign-ins, members joining and leaving, API key ' +
        'changes, data exports and changes to agents and their settings. ' +
        'Enterprise plan only. To stream events into a SIEM, poll with ' +
        '--start-date set to the newest createdAt you have, and drop events ' +
        'whose id you already stored. Use --json for the full `changes` and ' +
        '`metadata` of each event.'
    static override examples = [
        '<%= config.bin %> audit-logs list',
        '<%= config.bin %> audit-logs list --action export --entity-type conversation',
        '<%= config.bin %> audit-logs list --start-date 2026-12-01 --all --json'
    ]
    static override flags = {
        ...BaseCommand.baseFlags,
        limit: Flags.integer({
            description: 'Maximum items per page (1–100, default 20)',
            min: 1,
            max: 100
        }),
        cursor: Flags.string({
            description:
                'Pagination cursor from a previous page; repeat the same filters'
        }),
        all: Flags.boolean({ description: 'Fetch every page' }),
        'start-date': Flags.string({
            description:
                'Only events created at or after this date (YYYY-MM-DD or ISO 8601)'
        }),
        'end-date': Flags.string({
            description:
                'Only events created at or before this date (YYYY-MM-DD or ISO 8601); must not precede --start-date'
        }),
        'entity-type': Flags.string({
            description: 'Filter by entity type',
            options: [...ENTITY_TYPES]
        }),
        action: Flags.string({
            description: 'Filter by action',
            options: [...ACTIONS]
        })
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AuditLogsList)
        const client = this.apiClient(flags)

        const extra: Query = {}
        if (flags['start-date']) extra.startDate = flags['start-date']
        if (flags['end-date']) extra.endDate = flags['end-date']
        if (flags['entity-type'])
            extra.entityType = flags['entity-type'] as Query['entityType']
        if (flags.action) extra.action = flags.action as Query['action']

        const { pages, items } = await fetchPages<AuditLog>(
            (query) =>
                client.GET('/audit-logs', {
                    params: { query: { ...query, ...extra } }
                }),
            { limit: flags.limit, cursor: flags.cursor, all: flags.all }
        )
        const rows = items.map((e) => ({
            id: e.id,
            createdAt: e.createdAt,
            action: e.action,
            entityType: e.entityType,
            entityId: e.entityId,
            actor: e.actorEmail ?? e.actorName ?? e.userId ?? ''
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
