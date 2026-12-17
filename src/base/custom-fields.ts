import { UsageError } from '../errors/errors.js'

/** Merge `--custom-field key=value` flags over any `customFields` from --data. */
export function parseCustomFields(
    entries: string[] | undefined,
    fromData: unknown
): Record<string, unknown> | undefined {
    if (!entries?.length) return undefined
    const out: Record<string, unknown> =
        fromData && typeof fromData === 'object'
            ? { ...(fromData as Record<string, unknown>) }
            : {}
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
