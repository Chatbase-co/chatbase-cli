import { UsageError } from '../errors/errors.js'

/** Merge `--custom-field key=value` flags over any `customFields` from --data. */
export function parseCustomFields(
    entries: string[] | undefined,
    fromData: unknown
): Record<string, unknown> | undefined {
    if (!entries?.length) return undefined
    if (
        fromData !== undefined &&
        (typeof fromData !== 'object' ||
            fromData === null ||
            Array.isArray(fromData))
    ) {
        throw new UsageError(
            '--custom-field can only be combined with customFields given as a JSON object in --data.'
        )
    }
    const out: Record<string, unknown> = { ...fromData }
    for (const entry of entries) {
        const i = entry.indexOf('=')
        if (i < 1) {
            throw new UsageError(
                `--custom-field expects key=value, got "${entry}"`
            )
        }
        out[entry.slice(0, i)] = entry.slice(i + 1)
    }
    return out
}
