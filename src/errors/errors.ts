export class UsageError extends Error {}

export class ApiError extends Error {
    code: string
    status: number
    requestId?: string
    details?: unknown
    remediation?: string

    constructor(opts: {
        code: string
        message: string
        status: number
        requestId?: string
        details?: unknown
        remediation?: string
    }) {
        super(opts.message)
        this.code = opts.code
        this.status = opts.status
        this.requestId = opts.requestId
        this.details = opts.details
        this.remediation = opts.remediation
    }
}

/**
 * Remediation advice appended to API errors, resolved in two tiers:
 * exact error code first (this map), HTTP status fallback second
 * (STATUS_REMEDIATIONS). The server's own message always prints; these
 * only add "here's what to do about it".
 */
const REMEDIATIONS: Record<string, string> = {
    BUSINESS_HOURS_NOT_SET:
        'No default business hours are saved for this agent. Set them in Settings, Helpdesk, Business hours on chatbase.co.',
    TEAM_NOT_FOUND:
        'That --team-id is not a team of this agent. List team IDs with `chatbase helpdesk teams`.',
    EVENT_RUN_NOT_FOUND:
        'No run of this agent matches --run-id. Check the run ID and that it belongs to this agent.',
    EVENT_RUN_ENDED:
        'This run has already ended, so end_run cannot be sent again. Use --effect wake or context on a live run.',
    AUTH_MISSING_API_KEY:
        'Run `chatbase auth login`, or set CHATBASE_API_KEY. Keys live in chatbase.co → Workspace Settings → API Keys.',
    AUTH_INVALID_API_KEY:
        'Your key was rejected. Run `chatbase auth login` with a fresh key, or check CHATBASE_API_KEY.',
    AUTH_EXPIRED_API_KEY:
        'This API key has expired. Run `chatbase auth login` to authenticate again.',
    AUTH_INSUFFICIENT_PERMISSIONS:
        'This API key does not have permission for this operation. Check its scopes with `chatbase auth status`, re-pair with broader access via `chatbase auth login`, or ask a workspace admin.',
    SUBSCRIPTION_API_RESTRICTED_PLAN:
        'API access requires the Hobby plan or higher — upgrade at chatbase.co.',
    SUBSCRIPTION_HELPDESK_RESTRICTED_PLAN:
        'Help Desk requires the Basic plan or higher — upgrade at chatbase.co.',
    VALIDATION_INVALID_BODY: 'Fix the fields above and retry.',
    CONVERSATION_SEARCH_UNAVAILABLE:
        'Free-text search is off for HIPAA or redacted agents. Drop the QUERY argument and search with filters only.',
    VALIDATION_INVALID_CURSOR:
        'Pass the exact --cursor value the CLI printed for the previous page, or drop --cursor to start over.',
    VALIDATION_INVALID_DATE_RANGE:
        '--start-date is after --end-date. Swap them or fix the dates.',
    HELPDESK_NOT_ENABLED:
        'Help Desk is not activated for this agent. Enable it in the agent’s dashboard, then retry.',
    VALIDATION_CURSOR_QUERY_MISMATCH:
        'A --cursor only works with the exact query and filters that produced it. Repeat them unchanged, or drop --cursor to start over.',
    CONVERSATION_STATE_CHANGED:
        'Another actor (e.g. an operator taking over) changed the conversation mid-update. Nothing was changed; retry the command.',
    VALIDATION_SEARCH_WINDOW_EXCEEDED:
        'Search covers conversations created since the 1st of the month 12 months ago (UTC). Use `chatbase conversations export` for older ones.',
    CONVERSATION_SEARCH_BUSY:
        'The search index timed out or is overloaded. This is transient; retry in a few seconds, or narrow the date range.',
    AUTHOR_NOT_CALLER:
        'Through a connected app, --author-id/--author-email must be the signed-in user. Pass your own id or email.',
    TICKET_MERGED:
        'This ticket was merged into another ticket and no longer accepts replies; only moves between closed statuses are allowed. Continue on the ticket it was merged into.',
    PLAN_FEATURE_NOT_AVAILABLE:
        'This feature needs a higher-tier plan — upgrade at chatbase.co.',
    ACTION_LIMIT_REACHED:
        'Your plan caps enabled actions per agent. Disable another action with `chatbase actions update <id> --status disabled`, or upgrade.',
    ACTION_NAME_TAKEN:
        'Action names are compared ignoring case and treating `-` and `_` alike. Pick a different --name.',
    ACTION_CHANGE_NOT_ALLOWED:
        'The action cannot be put in that state (e.g. a draft cannot be enabled until its setup is finished in the dashboard). The message above says what to fix first.',
    PROCEDURE_LIMIT_REACHED:
        'Your plan caps enabled procedures per agent. Disable another with `chatbase procedures update <id> --status disabled`, or upgrade.',
    PROCEDURE_NAME_TAKEN:
        'Procedure names are unique per agent, ignoring case. Pick a different --name.',
    PROCEDURE_CHANGE_NOT_ALLOWED:
        'A procedure can only be enabled once every action its steps mention exists and is enabled. Enable those actions first (`chatbase actions update <id> --status enabled`).',
    PROFILE_PICTURE_UNAVAILABLE:
        'profilePictureUrl must be a publicly reachable PNG, JPEG, GIF or WebP image under the size limit. Nothing was changed.',
    TICKET_ATTACHMENT_UNSAFE:
        'An attachment is an executable or its content does not match its file extension. Remove it or attach a genuine document/image.',
    TICKET_ARCHIVED_STATUS:
        'That status is archived and cannot be applied. Pick an active one from `chatbase helpdesk statuses`.',
    TICKET_TEAM_MEMBER_CANNOT_BE_ASSIGNED:
        "The assignee's role on this agent cannot work Help Desk tickets (e.g. a Viewer). Assign a team member whose role can, or change their role in the dashboard.",
    TICKET_TAG_NOT_FOUND:
        'A tag name matches no tag of this agent (the error details list them). Create the tag in the Helpdesk settings first.',
    TICKET_TAG_ARCHIVED:
        'A tag to add is archived (the error details list them). Restore it in the Helpdesk settings first.',
    TICKET_TAG_LIMIT_REACHED:
        'A ticket can have at most 20 tags. Remove some in the same command with `chatbase tickets update <number> --remove-tag <name>`.',
    TICKET_CANNOT_BE_MERGED:
        'Both tickets must belong to the same customer and the target must be open. Only email, API, agent-created and Chat Bubble tickets, or two tickets on the same messaging channel, can be merged.',
    TICKET_INVALID_CUSTOM_FIELD_VALUE:
        'A custom field key is unknown or its value does not fit the field type. Run `chatbase helpdesk fields` for ids, types and select options. --custom-field sends strings only; pass numbers, booleans and lists through --data.',
    TICKET_CLOSED:
        "This ticket is closed or cancelled and cannot be reopened or replied to; it can only move between closed and cancelled. Reply on the conversation's open ticket, or take over the conversation from the dashboard to open a new one."
}

/**
 * Fallback tier: best-guess advice for error CODES this CLI version doesn't
 * know (e.g. the API added one after this release), keyed by HTTP status.
 * No 403 fallback: the API has many distinct 403 codes (AGENT_LIMIT_REACHED,
 * HELPDESK_NOT_ENABLED, plan gates, ...) whose server messages are already
 * self-explanatory — a blanket guess was actively misleading for most.
 */
const STATUS_REMEDIATIONS: Record<number, string> = {
    404: 'Resource not found — check the ID (agent IDs live in your dashboard).',
    413: 'The request body is too large. Send smaller or fewer files, or less data.',
    429: 'Rate limited — the CLI already retried; wait for the reset and try again.'
}

type ErrorEnvelope = {
    error: { code: string; message: string; details?: unknown }
}

function isErrorEnvelope(body: unknown): body is ErrorEnvelope {
    return (
        typeof body === 'object' &&
        body !== null &&
        typeof (body as ErrorEnvelope).error === 'object' &&
        typeof (body as ErrorEnvelope).error?.code === 'string'
    )
}

export function parseErrorResponse(
    status: number,
    body: unknown,
    requestId?: string
): ApiError {
    if (isErrorEnvelope(body)) {
        const { code, message, details } = body.error
        return new ApiError({
            code,
            message,
            status,
            requestId,
            details,
            remediation: REMEDIATIONS[code] ?? STATUS_REMEDIATIONS[status]
        })
    }
    return new ApiError({
        code: `HTTP_${status}`,
        message: `Request failed with status ${status}`,
        status,
        requestId,
        remediation: STATUS_REMEDIATIONS[status]
    })
}

export function formatApiError(
    err: ApiError,
    color: { red(s: string): string; dim(s: string): string }
): string {
    const lines: string[] = [color.red(`✗ ${err.message} (${err.code})`)]
    if (err.details && typeof err.details === 'object') {
        for (const [field, problem] of Object.entries(
            err.details as Record<string, unknown>
        )) {
            lines.push(`    ${field}  ${String(problem)}`)
        }
    }
    if (err.requestId) lines.push(color.dim(`  request id: ${err.requestId}`))
    if (err.remediation) lines.push(`  ${err.remediation}`)
    return lines.join('\n')
}
