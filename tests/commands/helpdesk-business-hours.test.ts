import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { MockAgent, setGlobalDispatcher } from 'undici'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Exceptions from '../../src/commands/helpdesk/business-hours/exceptions.js'
import BusinessHours from '../../src/commands/helpdesk/business-hours/index.js'
import Status from '../../src/commands/helpdesk/business-hours/status.js'
import Upcoming from '../../src/commands/helpdesk/business-hours/upcoming.js'

const BASE = 'https://www.chatbase.co'
const ROOT = '/api/v2/agents/agt_1/helpdesk/business-hours'
let mock: MockAgent

beforeEach(() => {
    mock = new MockAgent()
    mock.disableNetConnect()
    setGlobalDispatcher(mock)
    vi.stubEnv('CHATBASE_API_KEY', 'sk-test')
    vi.stubEnv('CHATBASE_AGENT_ID', 'agt_1')
    vi.stubEnv(
        'XDG_CONFIG_HOME',
        fs.mkdtempSync(path.join(os.tmpdir(), 'cb-business-hours-'))
    )
})

afterEach(async () => {
    await mock.close()
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
})

const stdout = () => vi.spyOn(process.stdout, 'write').mockReturnValue(true)
const joined = (spy: { mock: { calls: unknown[][] } }) =>
    spy.mock.calls.map((c) => String(c[0])).join('')

describe('chatbase helpdesk business-hours', () => {
    it('lists weekly hours per set', async () => {
        mock.get(BASE)
            .intercept({ path: ROOT, method: 'GET' })
            .reply(200, {
                businessHours: [
                    {
                        isDefault: true,
                        timezone: 'Europe/Zurich',
                        teamIds: [],
                        weeklyHours: [
                            {
                                day: 'monday',
                                startTime: '09:00',
                                endTime: '17:00'
                            }
                        ]
                    }
                ]
            })
        const out = stdout()
        await BusinessHours.run(['--plain'], process.cwd())
        expect(joined(out)).toContain('yes\tEurope/Zurich\t\tmon 09:00-17:00')
    })

    it('prints No results for an empty list', async () => {
        mock.get(BASE)
            .intercept({ path: ROOT, method: 'GET' })
            .reply(200, { businessHours: [] })
        const err = vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await BusinessHours.run([], process.cwd())
        expect(joined(err)).toContain('No results')
    })
})

describe('chatbase helpdesk business-hours exceptions', () => {
    it('renders hours, closed days and all-team scope', async () => {
        mock.get(BASE)
            .intercept({ path: `${ROOT}/exceptions`, method: 'GET' })
            .reply(200, {
                exceptions: [
                    {
                        name: 'Christmas',
                        startDate: '2026-12-25',
                        endDate: '2026-12-26',
                        isRepeatedYearly: true,
                        hours: [],
                        isOpenOnNormallyClosedDays: false,
                        teamIds: null
                    }
                ]
            })
        const out = stdout()
        await Exceptions.run(['--plain'], process.cwd())
        expect(joined(out)).toContain(
            'Christmas\t2026-12-25\t2026-12-26\tyes\t\tall'
        )
    })
})

describe('chatbase helpdesk business-hours status', () => {
    it('sends teamId and at under spec names and blanks null times', async () => {
        mock.get(BASE)
            .intercept({
                path: `${ROOT}/status`,
                method: 'GET',
                query: {
                    teamId: '3f2c0000-0000-4000-8000-000000000000',
                    at: '2026-12-25T10:00:00+01:00'
                }
            })
            .reply(200, {
                isOpen: true,
                checkedAt: '2026-12-25T09:00:00.000Z',
                timezone: 'Europe/Zurich',
                opensAt: null,
                closesAt: '2026-12-25T16:00:00.000Z'
            })
        const out = stdout()
        await Status.run(
            [
                '--team-id',
                '3f2c0000-0000-4000-8000-000000000000',
                '--at',
                '2026-12-25T10:00:00+01:00',
                '--plain'
            ],
            process.cwd()
        )
        expect(joined(out)).toContain(
            'yes\t2026-12-25T09:00:00.000Z\tEurope/Zurich\t\t2026-12-25T16:00:00.000Z'
        )
    })

    it('rejects --at without a zone', async () => {
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            Status.run(['--at', '2026-12-25T10:00:00'], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 2 } })
    })

    it('explains BUSINESS_HOURS_NOT_SET', async () => {
        mock.get(BASE)
            .intercept({ path: `${ROOT}/status`, method: 'GET' })
            .reply(404, {
                error: {
                    code: 'BUSINESS_HOURS_NOT_SET',
                    message: 'No default business hours'
                }
            })
        const err = vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(Status.run([], process.cwd())).rejects.toMatchObject({
            oclif: { exit: 1 }
        })
        expect(joined(err)).toContain('Settings, Helpdesk, Business hours')
    })
})

describe('chatbase helpdesk business-hours upcoming', () => {
    it('sends dayCount (default 7) and renders closed days and exceptions', async () => {
        mock.get(BASE)
            .intercept({
                path: `${ROOT}/upcoming`,
                method: 'GET',
                query: { dayCount: '30' }
            })
            .reply(200, {
                timezone: 'Europe/Zurich',
                days: [
                    {
                        date: '2026-12-25',
                        hours: [],
                        exceptionName: 'Christmas'
                    },
                    {
                        date: '2026-12-28',
                        hours: [{ startTime: '09:00', endTime: '17:00' }],
                        exceptionName: null
                    }
                ]
            })
        const out = stdout()
        await Upcoming.run(['--day-count', '30', '--plain'], process.cwd())
        const text = joined(out)
        expect(text).toContain('2026-12-25\t\tChristmas')
        expect(text).toContain('2026-12-28\t09:00-17:00\t')
    })

    it('defaults dayCount to 7', async () => {
        mock.get(BASE)
            .intercept({
                path: `${ROOT}/upcoming`,
                method: 'GET',
                query: { dayCount: '7' }
            })
            .reply(200, { timezone: 'UTC', days: [] })
        stdout()
        await Upcoming.run(['--json'], process.cwd())
    })

    it('rejects --day-count above 90', async () => {
        vi.spyOn(process.stderr, 'write').mockReturnValue(true)
        await expect(
            Upcoming.run(['--day-count', '91'], process.cwd())
        ).rejects.toMatchObject({ oclif: { exit: 2 } })
    })
})
