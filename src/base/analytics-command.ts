import { Flags } from '@oclif/core'
import { fetchPages, type PageFetcher } from '../client/paginate.js'
import type { Column } from '../output/render.js'
import { BaseCommand } from './base-command.js'

type AnalyticsFlags = {
    json?: boolean
    plain?: boolean
    quiet?: boolean
    verbose?: boolean
    'no-input'?: boolean
    'no-color'?: boolean
    limit?: number
    cursor?: string
    all?: boolean
    'agent-id'?: string
    'start-date': string
    'end-date': string
    'time-zone'?: string
}

/** Shared shape of the workspace-level `/analytics/*` endpoints: required
 * date window, comma-separated agent filter, cursor paging. */
export abstract class AnalyticsCommand extends BaseCommand {
    static override baseFlags = {
        ...BaseCommand.baseFlags,
        'start-date': Flags.string({
            description: 'First day to return (YYYY-MM-DD)',
            required: true
        }),
        'end-date': Flags.string({
            description:
                'Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days from --start-date counting both',
            required: true
        }),
        'agent-id': Flags.string({
            description:
                'Agent IDs to include (comma-separated); omit for every agent in the workspace'
        }),
        limit: Flags.integer({
            description:
                'Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so it can hold fewer rows, or none, while more remain',
            min: 1,
            max: 100
        }),
        cursor: Flags.string({
            description:
                'Pagination cursor from a previous page; repeat the same filters or the API rejects it'
        }),
        all: Flags.boolean({ description: 'Fetch every page' })
    }

    /** Adds `--time-zone` for the endpoints whose day boundaries depend on it. */
    static timeZoneFlag = {
        'time-zone': Flags.string({
            description:
                'IANA time zone that decides where each day starts and ends, e.g. America/New_York (default UTC)'
        })
    }

    /** Query params every analytics endpoint shares, under their spec names. */
    protected analyticsQuery(flags: AnalyticsFlags) {
        return {
            startDate: flags['start-date'],
            endDate: flags['end-date'],
            ...(flags['agent-id'] ? { agentId: flags['agent-id'] } : {}),
            ...(flags['time-zone'] ? { timeZone: flags['time-zone'] } : {})
        }
    }

    protected async report<T>(
        flags: AnalyticsFlags,
        fetcher: PageFetcher,
        columns: Column[],
        toRow: (item: T) => Record<string, string>
    ): Promise<void> {
        const { pages, items } = await fetchPages<T>(fetcher, {
            limit: flags.limit,
            cursor: flags.cursor,
            all: flags.all
        })
        const last = pages.at(-1)
        // --json must stay the raw API shape even when --all merges pages
        const raw =
            pages.length === 1
                ? pages[0]
                : { data: items, pagination: last?.pagination }
        this.printData(flags, raw, items.map(toRow), columns)
        if (!flags.all && last?.pagination.hasMore && last.pagination.cursor) {
            // A page can be short or empty while more rows remain, so
            // "No results." above is not the final word.
            this.note(
                flags,
                `More results: rerun with --cursor ${last.pagination.cursor} and the same filters (or use --all)`
            )
        }
    }
}
