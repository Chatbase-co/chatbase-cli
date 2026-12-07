import { Flags } from '@oclif/core'
import { BaseCommand, bodyFieldFlags } from '../../base/base-command.js'
import { readBodyData } from '../../base/body-input.js'
import { throwIfError } from '../../client/client.js'
import type { components } from '../../generated/api.js'

type CreateAgentBody = components['schemas']['CreateAgentBody']
type AgentCreatedResponse = components['schemas']['AgentCreatedResponse']
type PendingStep = NonNullable<AgentCreatedResponse['pendingSteps']>[number]

// Record over the spec enum: a new pending step fails typecheck until it has a hint.
const PENDING_STEP_HINTS: Record<PendingStep, (id: string) => string> = {
    ADD_SOURCE: (id) =>
        `ADD_SOURCE: add the site with \`chatbase sources create --type link --url <url> -a ${id}\``,
    TRAIN_AGENT: (id) =>
        `TRAIN_AGENT: start training with \`chatbase agents train ${id}\``,
    BRANDING: (id) =>
        `BRANDING: set the brand with \`chatbase agents styles ${id} --data '{"chat":{"brandColor":"#rrggbb","profilePictureUrl":"<image url>"}}'\``
}

export default class AgentsCreate extends BaseCommand {
    static override description = 'Create a new agent'
    static override examples = [
        '<%= config.bin %> agents create --name "Support Bot" --instructions "Be helpful"',
        '<%= config.bin %> agents create --name "Docs Bot" --url https://example.com --brand-from-url',
        '<%= config.bin %> agents create --data @agent.json'
    ]
    static override flags = {
        ...BaseCommand.baseFlags,
        ...bodyFieldFlags,
        name: Flags.string({ description: 'Agent name' }),
        instructions: Flags.string({ description: 'System instructions' }),
        model: Flags.string({ description: 'Model ID' }),
        url: Flags.string({
            description:
                'Website to add as a link source (training is queued automatically)'
        }),
        'brand-from-url': Flags.boolean({
            description:
                'Brand the agent from --url: its favicon becomes the avatar and its brand color themes the widget. Needs --url',
            dependsOn: ['url']
        }),
        data: Flags.string({
            description:
                'JSON body (@file, @-, or inline). Fields: name, instructions, model, visibility, temp, url, brandFromUrl'
        })
    }

    async run(): Promise<void> {
        const { flags } = await this.parse(AgentsCreate)
        const body = {
            ...(await readBodyData(flags.data, flags.field)),
            ...(flags.name ? { name: flags.name } : {}),
            ...(flags.instructions ? { instructions: flags.instructions } : {}),
            ...(flags.model ? { model: flags.model } : {}),
            ...(flags.url ? { url: flags.url } : {}),
            ...(flags['brand-from-url'] ? { brandFromUrl: true } : {})
        }
        const client = this.apiClient(flags)
        const { data, error, response } = await client.POST('/agents', {
            body: body as CreateAgentBody
        })
        throwIfError(response, error)
        const { id, pendingSteps } = data as AgentCreatedResponse
        if (flags.json) {
            process.stdout.write(`${JSON.stringify(data, null, 2)}\n`)
        } else {
            this.success(flags, `Created agent ${id}`)
            process.stdout.write(`${id}\n`)
            if (pendingSteps?.length) {
                const hints = pendingSteps.map(
                    (step) =>
                        `  ${PENDING_STEP_HINTS[step]?.(id) ?? `${step}: see the API docs`}`
                )
                // Not this.note: a failed step must show even under --quiet.
                process.stderr.write(
                    `${this.palette(flags).yellow('! Agent created, but some steps failed. Retry them:')}\n${hints.join('\n')}\n`
                )
            }
        }
    }
}
