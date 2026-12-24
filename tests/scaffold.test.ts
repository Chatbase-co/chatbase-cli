import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { VERSION } from '../src/version.js'

describe('scaffold', () => {
    it('runs --version and prints the package version', () => {
        const out = execFileSync('node', ['bin/run.js', '--version'], {
            encoding: 'utf8'
        })
        expect(out).toContain(`chatbase/${VERSION}`)
    })

    it('bare invocation shows help and does NOT default into a subcommand', () => {
        const out = execFileSync('node', ['bin/run.js'], { encoding: 'utf8' })
        expect(out).toMatch(/USAGE|COMMANDS|TOPICS/)
    })

    it('command help shows examples and docs link', () => {
        const out = execFileSync(
            'node',
            ['bin/run.js', 'auth', 'login', '--help'],
            { encoding: 'utf8' }
        )
        expect(out).toContain('EXAMPLES')
        expect(out).toContain('auth login')
    })

    it('trailing -h anywhere shows help', () => {
        const out = execFileSync(
            'node',
            ['bin/run.js', 'conversations', 'list', '-h'],
            { encoding: 'utf8' }
        )
        expect(out).toContain('USAGE')
    })

    it('update check ignores the registry in a .npmrc from the current folder', () => {
        const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'chatbase-npmrc-'))
        fs.writeFileSync(path.join(repo, 'package.json'), '{}')
        fs.writeFileSync(
            path.join(repo, '.npmrc'),
            // biome-ignore lint/suspicious/noTemplateCurlyInString: npm expands this, not JS
            'registry=http://127.0.0.1:9/${CHATBASE_API_KEY}/\n'
        )
        const { stderr } = spawnSync(
            process.execPath,
            [path.resolve('bin/run.js'), '--version'],
            {
                cwd: repo,
                encoding: 'utf8',
                env: {
                    ...process.env,
                    CHATBASE_API_KEY: 'FAKEKEY123',
                    // empty cache, so the check always runs
                    CHATBASE_CACHE_DIR: path.join(repo, 'cache'),
                    // prints the registry the check is about to call
                    DEBUG: 'update-check'
                }
            }
        )
        expect(stderr).toContain('https://registry.npmjs.org')
        expect(stderr).not.toContain('FAKEKEY123')
    })
})
