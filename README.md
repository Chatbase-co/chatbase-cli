# Chatbase CLI: Manage AI Agents from the Terminal

Chatbase is a platform for building AI agents that answer customer questions, take actions, and hand conversations to your team. The Chatbase CLI is the official command-line client for the [Chatbase API v2](https://www.chatbase.co/docs/api-v2/overview). Use the `chatbase` command to manage AI agents, knowledge sources, conversations, help-desk tickets, procedures, actions and WhatsApp templates from your terminal or CI pipelines.

## Install

```sh
npm install -g chatbase   # or: npx chatbase <command>
```

Requires Node 20+.

### Uninstall

```sh
npm uninstall -g chatbase
rm -rf ~/.config/chatbase ~/.local/state/chatbase ~/.cache/chatbase
rm -rf ~/Library/Caches/chatbase   # macOS: update-check cache
```

## Authenticate

```sh
chatbase auth login                       # interactive (paste your API key)
chatbase auth login --with-token < key.txt
export CHATBASE_API_KEY=...               # CI
```

Keys live in chatbase.co → Workspace Settings → API Keys (Hobby plan or higher).

## Quick start

```sh
chatbase auth login --browser   # approve the code at chatbase.co/activate
chatbase agents list            # list your AI agents
chatbase chat -a agt_123 -m "How do I reset my password?"
```

In CI, set `CHATBASE_API_KEY` instead of running `auth login`. Most commands accept `--json` for raw API output and `--plain` for tab-separated output in scripts.

## What you can manage from the terminal

| To do this | Run |
|---|---|
| Create, update, train, clone or delete an AI agent | `chatbase agents create`, `update`, `train`, `clone`, `delete` |
| Add or list knowledge sources | `chatbase sources create`, `chatbase sources list` |
| Chat with an AI agent | `chatbase chat` |
| List, search or export conversations | `chatbase conversations list`, `search`, `export` |
| Work help-desk tickets | `chatbase tickets list`, `search`, `reply` |
| Start a voice session | `chatbase voice start` |
| List WhatsApp templates or send one | `chatbase whatsapp templates`, `send-template` |
| Call any API v2 endpoint directly | `chatbase api METHOD PATH` |

## Privacy

The CLI sends no telemetry. Requests carry a `chatbase-cli/<version>` User-Agent so
Chatbase can distinguish CLI traffic server-side. The only network calls are the API
calls you invoke.

## Frequently asked questions

### How do I manage Chatbase AI agents from the terminal?

Install the CLI with `npm install -g chatbase`, then authenticate with `chatbase auth login --browser`. Run `chatbase agents list` to see your AI agents, and use `chatbase agents create`, `update`, `train`, `clone` or `delete` to manage them. It requires Node 20+.

### Is there an official Chatbase CLI?

Yes. This is the official command-line client for the Chatbase API v2. It covers AI agents, sources, conversations, help-desk tickets, procedures, actions, voice and WhatsApp templates. Run `npx chatbase <command>` to use it without installing.

### How do I authenticate the Chatbase CLI?

Run `chatbase auth login --browser` and approve the code at chatbase.co/activate. Or run `chatbase auth login` and paste an API key from Workspace Settings, API Keys. In CI, set `CHATBASE_API_KEY`. API keys need the Basic plan or higher.

### Can I use the Chatbase CLI in CI?

Yes. Set `CHATBASE_API_KEY` in the environment and run commands without `auth login`. Use `--json` for raw API output, `--plain` for tab-separated output, and `--no-input` so a command fails instead of prompting. Keep API keys in a secrets manager, never in the repository.

### Does the Chatbase CLI send telemetry?

No. Requests carry a `chatbase-cli/<version>` User-Agent so Chatbase can distinguish CLI traffic server-side. The only network calls are the API calls you invoke.

### How do I uninstall it?

Run `npm uninstall -g chatbase`, then remove `~/.config/chatbase`, `~/.local/state/chatbase` and `~/.cache/chatbase` (and `~/Library/Caches/chatbase` on macOS).

## Commands

<!-- commands -->
* [`chatbase actions delete ACTIONID`](#chatbase-actions-delete-actionid)
* [`chatbase actions get ACTIONID`](#chatbase-actions-get-actionid)
* [`chatbase actions list`](#chatbase-actions-list)
* [`chatbase actions update ACTIONID`](#chatbase-actions-update-actionid)
* [`chatbase agents analytics`](#chatbase-agents-analytics)
* [`chatbase agents auto-retrain [AGENTID]`](#chatbase-agents-auto-retrain-agentid)
* [`chatbase agents clone AGENTID`](#chatbase-agents-clone-agentid)
* [`chatbase agents create`](#chatbase-agents-create)
* [`chatbase agents delete AGENTID`](#chatbase-agents-delete-agentid)
* [`chatbase agents get [AGENTID]`](#chatbase-agents-get-agentid)
* [`chatbase agents list`](#chatbase-agents-list)
* [`chatbase agents styles [AGENTID]`](#chatbase-agents-styles-agentid)
* [`chatbase agents train [AGENTID]`](#chatbase-agents-train-agentid)
* [`chatbase agents update [AGENTID]`](#chatbase-agents-update-agentid)
* [`chatbase analytics active-users`](#chatbase-analytics-active-users)
* [`chatbase analytics breakdowns`](#chatbase-analytics-breakdowns)
* [`chatbase analytics conversations`](#chatbase-analytics-conversations)
* [`chatbase analytics credits`](#chatbase-analytics-credits)
* [`chatbase analytics helpdesk`](#chatbase-analytics-helpdesk)
* [`chatbase analytics helpdesk-channels`](#chatbase-analytics-helpdesk-channels)
* [`chatbase analytics helpdesk-operators`](#chatbase-analytics-helpdesk-operators)
* [`chatbase analytics topics`](#chatbase-analytics-topics)
* [`chatbase analytics widgets`](#chatbase-analytics-widgets)
* [`chatbase api METHOD PATH`](#chatbase-api-method-path)
* [`chatbase audit-logs list`](#chatbase-audit-logs-list)
* [`chatbase auth login`](#chatbase-auth-login)
* [`chatbase auth logout`](#chatbase-auth-logout)
* [`chatbase auth status`](#chatbase-auth-status)
* [`chatbase chat`](#chatbase-chat)
* [`chatbase chat retry`](#chatbase-chat-retry)
* [`chatbase collected-data list`](#chatbase-collected-data-list)
* [`chatbase config get KEY`](#chatbase-config-get-key)
* [`chatbase config list`](#chatbase-config-list)
* [`chatbase config set KEY [VALUE]`](#chatbase-config-set-key-value)
* [`chatbase conversations delete [CONVERSATIONID]`](#chatbase-conversations-delete-conversationid)
* [`chatbase conversations export`](#chatbase-conversations-export)
* [`chatbase conversations get [CONVERSATIONID]`](#chatbase-conversations-get-conversationid)
* [`chatbase conversations list`](#chatbase-conversations-list)
* [`chatbase conversations pause [CONVERSATIONID]`](#chatbase-conversations-pause-conversationid)
* [`chatbase conversations resume [CONVERSATIONID]`](#chatbase-conversations-resume-conversationid)
* [`chatbase conversations search [QUERY]`](#chatbase-conversations-search-query)
* [`chatbase conversations tool-result [CONVERSATIONID]`](#chatbase-conversations-tool-result-conversationid)
* [`chatbase events send TYPE`](#chatbase-events-send-type)
* [`chatbase health`](#chatbase-health)
* [`chatbase help [COMMAND]`](#chatbase-help-command)
* [`chatbase helpdesk activity`](#chatbase-helpdesk-activity)
* [`chatbase helpdesk attendance`](#chatbase-helpdesk-attendance)
* [`chatbase helpdesk business-hours`](#chatbase-helpdesk-business-hours)
* [`chatbase helpdesk business-hours exceptions`](#chatbase-helpdesk-business-hours-exceptions)
* [`chatbase helpdesk business-hours status`](#chatbase-helpdesk-business-hours-status)
* [`chatbase helpdesk business-hours upcoming`](#chatbase-helpdesk-business-hours-upcoming)
* [`chatbase helpdesk fields`](#chatbase-helpdesk-fields)
* [`chatbase helpdesk statuses`](#chatbase-helpdesk-statuses)
* [`chatbase helpdesk teams`](#chatbase-helpdesk-teams)
* [`chatbase leads list`](#chatbase-leads-list)
* [`chatbase messages feedback [MESSAGEID]`](#chatbase-messages-feedback-messageid)
* [`chatbase messages list`](#chatbase-messages-list)
* [`chatbase procedures create`](#chatbase-procedures-create)
* [`chatbase procedures delete PROCEDUREID`](#chatbase-procedures-delete-procedureid)
* [`chatbase procedures get PROCEDUREID`](#chatbase-procedures-get-procedureid)
* [`chatbase procedures list`](#chatbase-procedures-list)
* [`chatbase procedures update PROCEDUREID`](#chatbase-procedures-update-procedureid)
* [`chatbase sources create`](#chatbase-sources-create)
* [`chatbase sources delete SOURCEID`](#chatbase-sources-delete-sourceid)
* [`chatbase sources get SOURCEID`](#chatbase-sources-get-sourceid)
* [`chatbase sources list`](#chatbase-sources-list)
* [`chatbase sources restore SOURCEID`](#chatbase-sources-restore-sourceid)
* [`chatbase sources summary`](#chatbase-sources-summary)
* [`chatbase sources update SOURCEID`](#chatbase-sources-update-sourceid)
* [`chatbase tickets create`](#chatbase-tickets-create)
* [`chatbase tickets get TICKETNUMBER`](#chatbase-tickets-get-ticketnumber)
* [`chatbase tickets list`](#chatbase-tickets-list)
* [`chatbase tickets merge TICKETNUMBER`](#chatbase-tickets-merge-ticketnumber)
* [`chatbase tickets messages [TICKETNUMBER]`](#chatbase-tickets-messages-ticketnumber)
* [`chatbase tickets reply [TICKETNUMBER]`](#chatbase-tickets-reply-ticketnumber)
* [`chatbase tickets search QUERY`](#chatbase-tickets-search-query)
* [`chatbase tickets update TICKETNUMBER`](#chatbase-tickets-update-ticketnumber)
* [`chatbase voice start`](#chatbase-voice-start)
* [`chatbase whatsapp send-template TEMPLATE`](#chatbase-whatsapp-send-template-template)
* [`chatbase whatsapp templates`](#chatbase-whatsapp-templates)

## `chatbase actions delete ACTIONID`

Delete an action from the live agent at once (refused while a procedure mentions it)

```
USAGE
  $ chatbase actions delete ACTIONID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  ACTIONID  Action ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Delete an action from the live agent at once (refused while a procedure mentions it)

EXAMPLES
  $ chatbase actions delete 0b8f3c1e-... -a agt_123
```

_See code: [src/commands/actions/delete.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/actions/delete.ts)_

## `chatbase actions get ACTIONID`

Show one action: when to use it, the fields it collects, and its channels

```
USAGE
  $ chatbase actions get ACTIONID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  ACTIONID  Action ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show one action: when to use it, the fields it collects, and its channels

EXAMPLES
  $ chatbase actions get 0b8f3c1e-... -a agt_123

  $ chatbase actions get 0b8f3c1e-... -a agt_123 --json
```

_See code: [src/commands/actions/get.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/actions/get.ts)_

## `chatbase actions list`

List an agent's actions, sorted by name (configuration is not included; use `actions get`)

```
USAGE
  $ chatbase actions list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--limit <value>] [--cursor <value>] [--all]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page
      --limit=<value>       Maximum items per page
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List an agent's actions, sorted by name (configuration is not included; use `actions get`)

EXAMPLES
  $ chatbase actions list -a agt_123

  $ chatbase actions list -a agt_123 --all --json
```

_See code: [src/commands/actions/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/actions/list.ts)_

## `chatbase actions update ACTIONID`

Update an action's name, status, when-to-use, procedure-only flag, channel switches, or input fields. Changes go live at once.

```
USAGE
  $ chatbase actions update ACTIONID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>] [-f <value>...] [--name <value>] [--status enabled|disabled] [--when-to-use <value>]
    [--procedure-only] [--channel <value>...] [--data <value>]

ARGUMENTS
  ACTIONID  Action ID

FLAGS
  -a, --agent=<value>        Agent ID (or set CHATBASE_AGENT_ID)
  -f, --field=<value>...     Set a body field: -f key=value (repeatable)
  -q, --quiet                Suppress non-essential output
      --agent-name=<value>   Agent display name (looked up to an ID)
      --channel=<value>...   Switch a channel on or off as <channel>=on|off (repeatable); unlisted channels keep their
                             setting
      --data=<value>         JSON body (@file, @-, or inline). Use it for `fields`: it REPLACES the whole input-field
                             list, so send every field to keep (the `actions get --json` fields round-trip)
      --name=<value>         New name: 3-64 letters, digits, _ or -, unique per agent; procedures mentioning the old
                             name are updated
      --no-color             Disable colored output
      --no-input             Never prompt; fail instead
      --[no-]procedure-only  Only procedures can call the action
      --status=<option>      enabled or disabled (a draft cannot be disabled; enabling needs completed setup)
                             <options: enabled|disabled>
      --verbose              Verbose diagnostics
      --when-to-use=<value>  When the agent should call the action (max 3000 chars; @file or @- ok). Pass "" to clear;
                             required on enabled actions that are not procedure-only

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Update an action's name, status, when-to-use, procedure-only flag, channel switches, or input fields. Changes go live
  at once.

EXAMPLES
  $ chatbase actions update 0b8f3c1e-... --status enabled -a agt_123

  $ chatbase actions update 0b8f3c1e-... --name check_order --when-to-use "Use when the customer asks where their order is." -a agt_123

  $ chatbase actions update 0b8f3c1e-... --channel whatsapp=off --channel slack=on -a agt_123

  $ chatbase actions update 0b8f3c1e-... --data @fields.json -a agt_123
```

_See code: [src/commands/actions/update.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/actions/update.ts)_

## `chatbase agents analytics`

Show an agent’s activity over a date range

```
USAGE
  $ chatbase agents analytics [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--start-date <value>] [--end-date <value>] [--time-zone <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --end-date=<value>    Range end (YYYY-MM-DD, inclusive, or ISO 8601); defaults to now and is capped to now
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  Range start (YYYY-MM-DD or ISO 8601); defaults to 7 days before --end-date
      --time-zone=<value>   IANA time zone for conversationsByHour, e.g. America/New_York (default UTC)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show an agent’s activity over a date range

  Splits the range into 7 equal buckets (oldest first) with conversations, messages, sentiment, escalations and ratings
  per bucket. Use --json for the full response: help desk tickets, procedure, tool and action counts per bucket, plus
  totals by source, tool, country, answer confidence, hour of day and credits per day.

  Conversations count by last activity. The range must fall inside the searchable window (since the 1st of the month 12
  months ago, UTC). --time-zone only affects conversationsByHour, which is approximate for zones with a 30- or 45-minute
  offset.

EXAMPLES
  $ chatbase agents analytics -a agt_123

  $ chatbase agents analytics -a agt_123 --start-date 2026-10-01 --end-date 2026-10-31 --time-zone America/New_York --json
```

_See code: [src/commands/agents/analytics.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/analytics.ts)_

## `chatbase agents auto-retrain [AGENTID]`

Enable or disable automatic retraining for an agent

```
USAGE
  $ chatbase agents auto-retrain [AGENTID] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>] [--enabled] [--disabled]

ARGUMENTS
  [AGENTID]  Agent ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --disabled            Disable automatic retraining
      --enabled             Enable automatic retraining
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Enable or disable automatic retraining for an agent

EXAMPLES
  $ chatbase agents auto-retrain agt_123 --enabled

  $ chatbase agents auto-retrain --enabled
```

_See code: [src/commands/agents/auto-retrain.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/auto-retrain.ts)_

## `chatbase agents clone AGENTID`

Clone an agent, including all its sources (excluding Notion)

```
USAGE
  $ chatbase agents clone AGENTID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]

ARGUMENTS
  AGENTID  Agent ID to clone

FLAGS
  -q, --quiet     Suppress non-essential output
      --no-color  Disable colored output
      --no-input  Never prompt; fail instead
      --verbose   Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Clone an agent, including all its sources (excluding Notion)

EXAMPLES
  $ chatbase agents clone agt_123
```

_See code: [src/commands/agents/clone.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/clone.ts)_

## `chatbase agents create`

Create a new agent

```
USAGE
  $ chatbase agents create [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [-f <value>...] [--name
    <value>] [--instructions <value>] [--model <value>] [--brand-from-url --url <value>] [--data <value>]

FLAGS
  -f, --field=<value>...      Set a body field: -f key=value (repeatable)
  -q, --quiet                 Suppress non-essential output
      --brand-from-url        Brand the agent from --url: its favicon becomes the avatar and its brand color themes the
                              widget. Needs --url
      --data=<value>          JSON body (@file, @-, or inline). Fields: name, instructions, model, visibility, temp,
                              url, brandFromUrl
      --instructions=<value>  System instructions
      --model=<value>         Model ID
      --name=<value>          Agent name
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --url=<value>           Website to add as a link source (training is queued automatically)
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Create a new agent

EXAMPLES
  $ chatbase agents create --name "Support Bot" --instructions "Be helpful"

  $ chatbase agents create --name "Docs Bot" --url https://example.com --brand-from-url

  $ chatbase agents create --data @agent.json
```

_See code: [src/commands/agents/create.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/create.ts)_

## `chatbase agents delete AGENTID`

Permanently delete an agent (cannot be undone)

```
USAGE
  $ chatbase agents delete AGENTID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--confirm <value>]

ARGUMENTS
  AGENTID  Agent ID

FLAGS
  -q, --quiet            Suppress non-essential output
      --confirm=<value>  Confirm by repeating the agent ID (required in scripts and CI)
      --no-color         Disable colored output
      --no-input         Never prompt; fail instead
      --verbose          Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Permanently delete an agent (cannot be undone)

EXAMPLES
  $ chatbase agents delete agt_123 --confirm agt_123
```

_See code: [src/commands/agents/delete.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/delete.ts)_

## `chatbase agents get [AGENTID]`

Show one agent

```
USAGE
  $ chatbase agents get [AGENTID] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  [AGENTID]  Agent ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show one agent

EXAMPLES
  $ chatbase agents get agt_123

  $ chatbase agents get
```

_See code: [src/commands/agents/get.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/get.ts)_

## `chatbase agents list`

List all agents in the workspace

```
USAGE
  $ chatbase agents list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--limit <value>]
    [--cursor <value>] [--all]

FLAGS
  -q, --quiet           Suppress non-essential output
      --all             Fetch every page
      --cursor=<value>  Pagination cursor from a previous page
      --limit=<value>   Maximum items per page
      --no-color        Disable colored output
      --no-input        Never prompt; fail instead
      --verbose         Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List all agents in the workspace

EXAMPLES
  $ chatbase agents list

  $ chatbase agents list --json
```

_See code: [src/commands/agents/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/list.ts)_

## `chatbase agents styles [AGENTID]`

Update visual styles for an agent

```
USAGE
  $ chatbase agents styles [AGENTID] --data <value> [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]
    [--agent-name <value> | -a <value>] [-f <value>...]

ARGUMENTS
  [AGENTID]  Agent ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -f, --field=<value>...    Set a body field: -f key=value (repeatable)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --data=<value>        (required) JSON body (@file, @-, or inline). See API docs for style properties
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Update visual styles for an agent

EXAMPLES
  $ chatbase agents styles agt_123 --data '{"chat":{"theme":"dark"}}'

  $ chatbase agents styles --data @styles.json
```

_See code: [src/commands/agents/styles.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/styles.ts)_

## `chatbase agents train [AGENTID]`

Deprecated: sources train automatically on write, so this does nothing

```
USAGE
  $ chatbase agents train [AGENTID] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  [AGENTID]  Agent ID to train (defaults to the configured agent, like other commands)

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Deprecated: sources train automatically on write, so this does nothing

EXAMPLES
  $ chatbase agents train agt_123

  $ chatbase agents train
```

_See code: [src/commands/agents/train.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/train.ts)_

## `chatbase agents update [AGENTID]`

Update an existing agent

```
USAGE
  $ chatbase agents update [AGENTID] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>] [-f <value>...] [--name <value>] [--instructions <value>] [--model <value>] [--model-fallback]
    [--retention-days <value> | --keep-conversations] [--data <value>]

ARGUMENTS
  [AGENTID]  Agent ID

FLAGS
  -a, --agent=<value>           Agent ID (or set CHATBASE_AGENT_ID)
  -f, --field=<value>...        Set a body field: -f key=value (repeatable)
  -q, --quiet                   Suppress non-essential output
      --agent-name=<value>      Agent display name (looked up to an ID)
      --data=<value>            JSON body (@file, @-, or inline). Fields: name, instructions, model, visibility, temp,
                                modelFallbackEnabled, allowedDomains, isDirectIframeAccessBlocked,
                                conversationRetentionDays
      --instructions=<value>    System instructions
      --keep-conversations      Turn off conversation auto-deletion (sends conversationRetentionDays: null)
      --model=<value>           Model ID
      --[no-]model-fallback     Use a backup model when the agent's model provider is down (--no-model-fallback to
                                disable)
      --name=<value>            Agent name
      --no-color                Disable colored output
      --no-input                Never prompt; fail instead
      --retention-days=<value>  Delete conversations this many days after their last message (30-1095). Needs
                                chatlogs:delete; free plans cannot set it
      --verbose                 Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Update an existing agent

EXAMPLES
  $ chatbase agents update agt_123 --name "New Name"

  $ chatbase agents update --name "New Name"

  $ chatbase agents update agt_123 --retention-days 90

  $ chatbase agents update agt_123 --data @agent.json
```

_See code: [src/commands/agents/update.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/agents/update.ts)_

## `chatbase analytics active-users`

Daily and weekly active users per agent

```
USAGE
  $ chatbase analytics active-users --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-id <value>] [--limit <value>] [--cursor <value>] [--all]

FLAGS
  -q, --quiet               Suppress non-essential output
      --agent-id=<value>    Agent IDs to include (comma-separated); omit for every agent in the workspace
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same filters or the API rejects it
      --end-date=<value>    (required) Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days
                            from --start-date counting both
      --limit=<value>       Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so
                            it can hold fewer rows, or none, while more remain
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day to return (YYYY-MM-DD)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Daily and weekly active users per agent

  Returns daily and weekly active users per agent and UTC day, as in the dashboard Active users card. Anonymous visitors
  count by device. Analytics endpoints share a limit of 30 calls per 10 seconds per account.

EXAMPLES
  $ chatbase analytics active-users --start-date 2026-12-01 --end-date 2026-12-14

  $ chatbase analytics active-users --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json
```

_See code: [src/commands/analytics/active-users.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/analytics/active-users.ts)_

## `chatbase analytics breakdowns`

Conversations per agent, day, and channel, country, or Action

```
USAGE
  $ chatbase analytics breakdowns --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-id <value>] [--limit <value>] [--cursor <value>] [--all] [--time-zone <value>]

FLAGS
  -q, --quiet               Suppress non-essential output
      --agent-id=<value>    Agent IDs to include (comma-separated); omit for every agent in the workspace
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same filters or the API rejects it
      --end-date=<value>    (required) Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days
                            from --start-date counting both
      --limit=<value>       Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so
                            it can hold fewer rows, or none, while more remain
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day to return (YYYY-MM-DD)
      --time-zone=<value>   IANA time zone that decides where each day starts and ends, e.g. America/New_York (default
                            UTC)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Conversations per agent, day, and channel, country, or Action

  Returns conversations per agent, day and dimension (channel, country or Action), as in the dashboard Chats cards.
  Covers the last 12 months. Analytics endpoints share a limit of 30 calls per 10 seconds per account.

EXAMPLES
  $ chatbase analytics breakdowns --start-date 2026-12-01 --end-date 2026-12-14

  $ chatbase analytics breakdowns --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json
```

_See code: [src/commands/analytics/breakdowns.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/analytics/breakdowns.ts)_

## `chatbase analytics conversations`

Daily chat counts per agent

```
USAGE
  $ chatbase analytics conversations --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-id <value>] [--limit <value>] [--cursor <value>] [--all] [--time-zone <value>]

FLAGS
  -q, --quiet               Suppress non-essential output
      --agent-id=<value>    Agent IDs to include (comma-separated); omit for every agent in the workspace
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same filters or the API rejects it
      --end-date=<value>    (required) Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days
                            from --start-date counting both
      --limit=<value>       Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so
                            it can hold fewer rows, or none, while more remain
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day to return (YYYY-MM-DD)
      --time-zone=<value>   IANA time zone that decides where each day starts and ends, e.g. America/New_York (default
                            UTC)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Daily chat counts per agent

  One row per agent and day with the Chats and Sentiment numbers from the dashboard. Sentiment columns need a plan with
  advanced analytics and render empty without it. Covers the last 12 months. Analytics endpoints share a limit of 30
  calls per 10 seconds per account.

EXAMPLES
  $ chatbase analytics conversations --start-date 2026-12-01 --end-date 2026-12-14

  $ chatbase analytics conversations --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json
```

_See code: [src/commands/analytics/conversations.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/analytics/conversations.ts)_

## `chatbase analytics credits`

Message credits used per agent and day

```
USAGE
  $ chatbase analytics credits --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-id <value>] [--limit <value>] [--cursor <value>] [--all]

FLAGS
  -q, --quiet               Suppress non-essential output
      --agent-id=<value>    Agent IDs to include (comma-separated); omit for every agent in the workspace
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same filters or the API rejects it
      --end-date=<value>    (required) Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days
                            from --start-date counting both
      --limit=<value>       Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so
                            it can hold fewer rows, or none, while more remain
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day to return (YYYY-MM-DD)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Message credits used per agent and day

  Returns message credits used per agent and UTC day, as on the Usage page. Days with no usage have no row. Analytics
  endpoints share a limit of 30 calls per 10 seconds per account.

EXAMPLES
  $ chatbase analytics credits --start-date 2026-12-01 --end-date 2026-12-14

  $ chatbase analytics credits --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json
```

_See code: [src/commands/analytics/credits.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/analytics/credits.ts)_

## `chatbase analytics helpdesk`

Helpdesk overview numbers per agent and day

```
USAGE
  $ chatbase analytics helpdesk --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-id <value>] [--limit <value>] [--cursor <value>] [--all]

FLAGS
  -q, --quiet               Suppress non-essential output
      --agent-id=<value>    Agent IDs to include (comma-separated); omit for every agent in the workspace
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same filters or the API rejects it
      --end-date=<value>    (required) Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days
                            from --start-date counting both
      --limit=<value>       Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so
                            it can hold fewer rows, or none, while more remain
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day to return (YYYY-MM-DD)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Helpdesk overview numbers per agent and day

  Tickets, replies, response times (seconds), satisfaction and first contact resolution per agent and UTC day. Agents
  without Helpdesk are skipped, unless named in --agent-id, which fails with HELPDESK_NOT_ENABLED. Use --json for
  ratings and survey counts. Analytics endpoints share a limit of 30 calls per 10 seconds per account.

EXAMPLES
  $ chatbase analytics helpdesk --start-date 2026-12-01 --end-date 2026-12-14

  $ chatbase analytics helpdesk --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json
```

_See code: [src/commands/analytics/helpdesk.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/analytics/helpdesk.ts)_

## `chatbase analytics helpdesk-channels`

Helpdesk tickets created per agent and channel

```
USAGE
  $ chatbase analytics helpdesk-channels --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-id <value>] [--limit <value>] [--cursor <value>] [--all]

FLAGS
  -q, --quiet               Suppress non-essential output
      --agent-id=<value>    Agent IDs to include (comma-separated); omit for every agent in the workspace
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same filters or the API rejects it
      --end-date=<value>    (required) Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days
                            from --start-date counting both
      --limit=<value>       Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so
                            it can hold fewer rows, or none, while more remain
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day to return (YYYY-MM-DD)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Helpdesk tickets created per agent and channel

  Tickets created per agent and channel for the whole range, as in the Helpdesk By channel card; days are UTC. Agents
  without Helpdesk are skipped, unless named in --agent-id, which fails with HELPDESK_NOT_ENABLED. Analytics endpoints
  share a limit of 30 calls per 10 seconds per account.

EXAMPLES
  $ chatbase analytics helpdesk-channels --start-date 2026-12-01 --end-date 2026-12-14

  $ chatbase analytics helpdesk-channels --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json
```

_See code: [src/commands/analytics/helpdesk-channels.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/analytics/helpdesk-channels.ts)_

## `chatbase analytics helpdesk-operators`

Helpdesk performance per agent and operator

```
USAGE
  $ chatbase analytics helpdesk-operators --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-id <value>] [--limit <value>] [--cursor <value>] [--all]

FLAGS
  -q, --quiet               Suppress non-essential output
      --agent-id=<value>    Agent IDs to include (comma-separated); omit for every agent in the workspace
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same filters or the API rejects it
      --end-date=<value>    (required) Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days
                            from --start-date counting both
      --limit=<value>       Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so
                            it can hold fewer rows, or none, while more remain
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day to return (YYYY-MM-DD)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Helpdesk performance per agent and operator

  One row per agent and operator for the whole range, as in the Helpdesk agent performance table. Counts follow each
  ticket's current assignee; days are UTC. Agents without Helpdesk are skipped, unless named in --agent-id, which fails
  with HELPDESK_NOT_ENABLED. Analytics endpoints share a limit of 30 calls per 10 seconds per account.

EXAMPLES
  $ chatbase analytics helpdesk-operators --start-date 2026-12-01 --end-date 2026-12-14

  $ chatbase analytics helpdesk-operators --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json
```

_See code: [src/commands/analytics/helpdesk-operators.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/analytics/helpdesk-operators.ts)_

## `chatbase analytics topics`

Conversations per agent, day, topic, and subtopic

```
USAGE
  $ chatbase analytics topics --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-id <value>] [--limit <value>] [--cursor <value>] [--all]

FLAGS
  -q, --quiet               Suppress non-essential output
      --agent-id=<value>    Agent IDs to include (comma-separated); omit for every agent in the workspace
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same filters or the API rejects it
      --end-date=<value>    (required) Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days
                            from --start-date counting both
      --limit=<value>       Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so
                            it can hold fewer rows, or none, while more remain
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day to return (YYYY-MM-DD)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Conversations per agent, day, topic, and subtopic

  One row per topic and one per subtopic, per agent and UTC day, as in the dashboard Topics page. Topics are labeled
  overnight, so the latest day can be missing. Requires a plan with advanced analytics. Analytics endpoints share a
  limit of 30 calls per 10 seconds per account.

EXAMPLES
  $ chatbase analytics topics --start-date 2026-12-01 --end-date 2026-12-14

  $ chatbase analytics topics --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json
```

_See code: [src/commands/analytics/topics.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/analytics/topics.ts)_

## `chatbase analytics widgets`

Widget appearances, impressions, and interactions

```
USAGE
  $ chatbase analytics widgets --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-id <value>] [--limit <value>] [--cursor <value>] [--all] [--time-zone <value>]

FLAGS
  -q, --quiet               Suppress non-essential output
      --agent-id=<value>    Agent IDs to include (comma-separated); omit for every agent in the workspace
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same filters or the API rejects it
      --end-date=<value>    (required) Last day to return (YYYY-MM-DD), inclusive; not after today and at most 366 days
                            from --start-date counting both
      --limit=<value>       Maximum rows per page (1–100, default 100); a page covers one agent and a window of days, so
                            it can hold fewer rows, or none, while more remain
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day to return (YYYY-MM-DD)
      --time-zone=<value>   IANA time zone that decides where each day starts and ends, e.g. America/New_York (default
                            UTC)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Widget appearances, impressions, and interactions

  Returns Widget appearances, impressions and interactions per agent, day, Widget and tracked element, as in the
  dashboard Widgets page. Requires a plan with advanced analytics. Covers the last 12 months. Analytics endpoints share
  a limit of 30 calls per 10 seconds per account.

EXAMPLES
  $ chatbase analytics widgets --start-date 2026-12-01 --end-date 2026-12-14

  $ chatbase analytics widgets --start-date 2026-12-01 --end-date 2026-12-14 --agent-id agt_1,agt_2 --all --json
```

_See code: [src/commands/analytics/widgets.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/analytics/widgets.ts)_

## `chatbase api METHOD PATH`

Call the Chatbase API directly — an escape hatch for endpoints without a dedicated command

```
USAGE
  $ chatbase api METHOD PATH [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [-f
    <value>...] [--query <value>...] [--body <value>]

ARGUMENTS
  METHOD  (GET|POST|PUT|PATCH|DELETE) HTTP method
  PATH    API path relative to /api/v2, e.g. /agents

FLAGS
  -f, --field=<value>...  Set a body field: -f key=value (repeatable)
  -q, --quiet             Suppress non-essential output
      --body=<value>      JSON request body (@file, @-, or inline JSON)
      --no-color          Disable colored output
      --no-input          Never prompt; fail instead
      --query=<value>...  Query param k=v (repeatable)
      --verbose           Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Call the Chatbase API directly — an escape hatch for endpoints without a dedicated command

EXAMPLES
  $ chatbase api GET /agents

  $ chatbase api GET /agents --field limit=5

  $ chatbase api POST /agents --body '{"name":"Support Bot"}'

  $ chatbase api PATCH /agents/agt_123 --body @patch.json
```

_See code: [src/commands/api.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/api.ts)_

## `chatbase audit-logs list`

List the account’s audit log events

```
USAGE
  $ chatbase audit-logs list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--limit <value>]
    [--cursor <value>] [--all] [--start-date <value>] [--end-date <value>] [--entity-type
    agent|action|procedure|widget|integration|channel|conversation|source|campaign|contact|company|hipaa_webhook|audit_l
    og_webhook|connected_app|usage_alert|scheduled_report|member|api_key|billing|helpdesk|help_page|data_field|test|miss
    ion|ticket|lead|data_submission] [--action
    create|update|delete|send|cancel|regenerate|verify|transfer|run|restore|view|retry|export|sign_in|join]

FLAGS
  -q, --quiet                 Suppress non-essential output
      --action=<option>       Filter by action
                              <options: create|update|delete|send|cancel|regenerate|verify|transfer|run|restore|view|ret
                              ry|export|sign_in|join>
      --all                   Fetch every page
      --cursor=<value>        Pagination cursor from a previous page; repeat the same filters
      --end-date=<value>      Only events created at or before this date (YYYY-MM-DD or ISO 8601); must not precede
                              --start-date
      --entity-type=<option>  Filter by entity type
                              <options:
                              agent|action|procedure|widget|integration|channel|conversation|source|campaign|contact|com
                              pany|hipaa_webhook|audit_log_webhook|connected_app|usage_alert|scheduled_report|member|api
                              _key|billing|helpdesk|help_page|data_field|test|mission|ticket|lead|data_submission>
      --limit=<value>         Maximum items per page (1–100, default 20)
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --start-date=<value>    Only events created at or after this date (YYYY-MM-DD or ISO 8601)
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List the account’s audit log events

  Newest first: SSO sign-ins, members joining and leaving, API key changes, data exports and changes to agents and their
  settings. Enterprise plan only. To stream events into a SIEM, poll with --start-date set to the newest createdAt you
  have, and drop events whose id you already stored. Use --json for the full `changes` and `metadata` of each event.

EXAMPLES
  $ chatbase audit-logs list

  $ chatbase audit-logs list --action export --entity-type conversation

  $ chatbase audit-logs list --start-date 2026-12-01 --all --json
```

_See code: [src/commands/audit-logs/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/audit-logs/list.ts)_

## `chatbase auth login`

Authenticate with Chatbase — paste an API key or log in via browser

```
USAGE
  $ chatbase auth login [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--with-token] [--browser]

FLAGS
  -q, --quiet       Suppress non-essential output
      --browser     Log in via browser — approve a code at chatbase.co/activate
      --no-color    Disable colored output
      --no-input    Never prompt; fail instead
      --verbose     Verbose diagnostics
      --with-token  Read the API key from stdin

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Authenticate with Chatbase — paste an API key or log in via browser

EXAMPLES
  $ chatbase auth login

  $ chatbase auth login --browser

  cat key.txt | chatbase auth login --with-token
```

_See code: [src/commands/auth/login.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/auth/login.ts)_

## `chatbase auth logout`

Remove the stored API key (revokes CLI-paired keys server-side)

```
USAGE
  $ chatbase auth logout [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]

FLAGS
  -q, --quiet     Suppress non-essential output
      --no-color  Disable colored output
      --no-input  Never prompt; fail instead
      --verbose   Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Remove the stored API key (revokes CLI-paired keys server-side)

EXAMPLES
  $ chatbase auth logout
```

_See code: [src/commands/auth/logout.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/auth/logout.ts)_

## `chatbase auth status`

Show the active credential and where it comes from

```
USAGE
  $ chatbase auth status [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]

FLAGS
  -q, --quiet     Suppress non-essential output
      --no-color  Disable colored output
      --no-input  Never prompt; fail instead
      --verbose   Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show the active credential and where it comes from

EXAMPLES
  $ chatbase auth status
```

_See code: [src/commands/auth/status.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/auth/status.ts)_

## `chatbase chat`

Send a message to an agent and print its response

```
USAGE
  $ chatbase chat [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [-m <value>] [--resume --conversation <value>] [--no-stream]

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -m, --message=<value>       Message to send (else read from piped stdin, else an interactive REPL)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --conversation=<value>  Continue an existing conversation
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --no-stream             Wait for the complete response instead of streaming tokens
      --resume                Replay the last few messages when continuing a conversation
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Send a message to an agent and print its response

EXAMPLES
  $ chatbase chat -a agt_123 -m "How do I reset my password?"

  echo "summarize our refund policy" | chatbase chat -a agt_123

  $ chatbase chat -a agt_123 -m "and then?" --conversation conv_123

  $ chatbase chat -a agt_123 -m "hi" --no-stream

  $ chatbase chat -a agt_123 -m "hi" --json
```

_See code: [src/commands/chat/index.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/chat/index.ts)_

## `chatbase chat retry`

Retry generating an assistant response (discards that message and everything after it in the conversation)

```
USAGE
  $ chatbase chat retry --conversation <value> --message-id <value> [--json] [--plain] [-q] [--verbose]
    [--no-input] [--no-color] [--agent-name <value> | -a <value>] [--no-stream]

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --conversation=<value>  (required) The conversation ID to retry in
      --message-id=<value>    (required) The message ID to retry from
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --no-stream             Wait for the complete response instead of streaming tokens
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Retry generating an assistant response (discards that message and everything after it in the conversation)

EXAMPLES
  $ chatbase chat retry --conversation c_123 -a agt_123 --message-id msg_456

  $ chatbase chat retry --conversation c_123 -a agt_123 --message-id msg_456 --no-stream
```

_See code: [src/commands/chat/retry.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/chat/retry.ts)_

## `chatbase collected-data list`

List data saved by an agent’s Collect data actions

```
USAGE
  $ chatbase collected-data list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--limit <value>] [--cursor <value>] [--all] [--action-id <value>] [--start-date <value>] [--end-date
    <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --action-id=<value>   Only submissions collected by this action (UUID)
      --agent-name=<value>  Agent display name (looked up to an ID)
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page
      --end-date=<value>    Created at or before this YYYY-MM-DD date (inclusive, end of day UTC) or ISO 8601 date-time
      --limit=<value>       Maximum items per page
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  Created after this YYYY-MM-DD date (start of day, UTC) or ISO 8601 date-time
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List data saved by an agent’s Collect data actions

  Lists submissions newest first. Narrow by action with --action-id and by submission time with --start-date /
  --end-date.

EXAMPLES
  $ chatbase collected-data list -a agt_123

  $ chatbase collected-data list -a agt_123 --action-id 3f6c1a2e-0000-4000-8000-000000000000 --start-date 2026-11-01

  $ chatbase collected-data list -a agt_123 --all --json
```

_See code: [src/commands/collected-data/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/collected-data/list.ts)_

## `chatbase config get KEY`

Print a resolved CLI configuration value and where it comes from

```
USAGE
  $ chatbase config get KEY [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]

ARGUMENTS
  KEY  agent | timeout

FLAGS
  -q, --quiet     Suppress non-essential output
      --no-color  Disable colored output
      --no-input  Never prompt; fail instead
      --verbose   Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Print a resolved CLI configuration value and where it comes from

EXAMPLES
  $ chatbase config get agent

  $ chatbase config get timeout
```

_See code: [src/commands/config/get.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/config/get.ts)_

## `chatbase config list`

List every resolved CLI configuration value and its source

```
USAGE
  $ chatbase config list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]

FLAGS
  -q, --quiet     Suppress non-essential output
      --no-color  Disable colored output
      --no-input  Never prompt; fail instead
      --verbose   Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List every resolved CLI configuration value and its source

EXAMPLES
  $ chatbase config list
```

_See code: [src/commands/config/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/config/list.ts)_

## `chatbase config set KEY [VALUE]`

Set a CLI configuration value

```
USAGE
  $ chatbase config set KEY [VALUE] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]

ARGUMENTS
  KEY      agent | timeout
  [VALUE]  New value (omit for agent to pick interactively)

FLAGS
  -q, --quiet     Suppress non-essential output
      --no-color  Disable colored output
      --no-input  Never prompt; fail instead
      --verbose   Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Set a CLI configuration value

EXAMPLES
  $ chatbase config set agent agt_123

  $ chatbase config set agent

  $ chatbase config set timeout 60000
```

_See code: [src/commands/config/set.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/config/set.ts)_

## `chatbase conversations delete [CONVERSATIONID]`

Permanently delete a conversation, or all of a user’s conversations

```
USAGE
  $ chatbase conversations delete [CONVERSATIONID] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]
    [--agent-name <value> | -a <value>] [--user <value>] [--confirm <value>]

ARGUMENTS
  [CONVERSATIONID]  Conversation ID (omit when using --user)

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --confirm=<value>     Confirm by repeating the conversation or user ID (required in scripts and CI)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --user=<value>        Delete every conversation of this user ID (for identified widget users, the contact’s
                            external ID)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Permanently delete a conversation, or all of a user’s conversations

  Deletes from every source (API, widget, WhatsApp, and the like); deleted conversations disappear from chat logs and
  API responses. This cannot be undone.

  With --user, deletes every conversation of that user. Deleting a contact does not delete their conversations, so run
  this as well. Conversations still in HIPAA processing are skipped; rerun later to delete them.

EXAMPLES
  $ chatbase conversations delete conv_123 -a agt_123 --confirm conv_123

  $ chatbase conversations delete --user jane@example.com -a agt_123 --confirm jane@example.com
```

_See code: [src/commands/conversations/delete.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/conversations/delete.ts)_

## `chatbase conversations export`

Export conversations from every source, with full message history

```
USAGE
  $ chatbase conversations export [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--cursor <value>] [--limit <value>] [--all] [-o <value>] [--start-date <value>] [--end-date <value>]
    [--conversation <value>] [--include summary|messages] [--source <value>]

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -o, --output=<value>        Write export JSON to a file instead of stdout
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --all                   Fetch every page
      --conversation=<value>  Export only this conversation ID, from any source (widget, API, WhatsApp, …)
      --cursor=<value>        Opaque cursor from a previous response
      --end-date=<value>      Only conversations created at or before this YYYY-MM-DD date (inclusive) or ISO 8601
                              date-time
      --include=<option>      Whether to embed message bodies; summary omits them for a cheaper triage pass
                              <options: summary|messages>
      --limit=<value>         Items per page (1-20, default 20)
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --source=<value>        Restrict to these conversation sources (comma-separated, e.g. "Widget or
                              Iframe,WhatsApp"). Omit for all sources
      --start-date=<value>    Only conversations created at or after this YYYY-MM-DD date or ISO 8601 date-time
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Export conversations from every source, with full message history

  Export conversations with full message history, newest first.

  This is the only endpoint that returns conversations from every source — the chat bubble and external integrations
  (Slack, WhatsApp, Instagram, Messenger, and the like) as well as API-created ones. Prefer it over `conversations list`
  whenever you need real traffic rather than just programmatically created conversations. Each item embeds its own
  `messages` array, so no follow-up `conversations get` or `messages list` call is needed (and neither works for
  bubble/integration conversations).

EXAMPLES
  $ chatbase conversations export -a agt_123

  $ chatbase conversations export -a agt_123 --all -o export.json

  $ chatbase conversations export -a agt_123 --start-date 2024-01-01 --end-date 2024-01-31

  $ chatbase conversations export -a agt_123 --include summary --source Widget,WhatsApp

  $ chatbase conversations export -a agt_123 --conversation conv_123
```

_See code: [src/commands/conversations/export.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/conversations/export.ts)_

## `chatbase conversations get [CONVERSATIONID]`

Show one conversation

```
USAGE
  $ chatbase conversations get [CONVERSATIONID] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]
    [--agent-name <value> | -a <value>] [--conversation <value>]

ARGUMENTS
  [CONVERSATIONID]  Conversation ID (alternative to --conversation)

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --conversation=<value>  Conversation ID
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show one conversation

EXAMPLES
  $ chatbase conversations get conv_123 -a agt_123

  $ chatbase conversations get --conversation conv_123 -a agt_123
```

_See code: [src/commands/conversations/get.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/conversations/get.ts)_

## `chatbase conversations list`

List an agent’s API-created conversations

```
USAGE
  $ chatbase conversations list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--limit <value>] [--cursor <value>] [--all] [--user <value>] [--start-date <value>] [--end-date <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page
      --end-date=<value>    Only conversations created at or before this YYYY-MM-DD date (inclusive) or ISO 8601
                            date-time
      --limit=<value>       Maximum items per page
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  Only conversations created at or after this YYYY-MM-DD date or ISO 8601 date-time
      --user=<value>        List conversations for a specific user (uses GET /users/{userId}/conversations)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List an agent’s API-created conversations

  List conversations for an agent, newest first.

  Scope: the API v2 list endpoint returns only conversations created programmatically through the API. Conversations
  from the chat bubble and external integrations (Slack, WhatsApp, Instagram, Messenger, and the like) are not
  accessible here and are not counted in `total`. Use `chatbase conversations export` to read conversations from every
  source — it also embeds full message history, which `conversations get` and `messages list` cannot retrieve for those
  conversations.

EXAMPLES
  $ chatbase conversations list -a agt_123

  $ chatbase conversations list -a agt_123 --user usr_456

  $ chatbase conversations list -a agt_123 --start-date 2024-01-01 --end-date 2024-01-31

  $ chatbase conversations list -a agt_123 --all --json
```

_See code: [src/commands/conversations/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/conversations/list.ts)_

## `chatbase conversations pause [CONVERSATIONID]`

Pause a conversation

```
USAGE
  $ chatbase conversations pause [CONVERSATIONID] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]
    [--agent-name <value> | -a <value>] [--conversation <value>]

ARGUMENTS
  [CONVERSATIONID]  Conversation ID (alternative to --conversation)

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --conversation=<value>  Conversation ID
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Pause a conversation

EXAMPLES
  $ chatbase conversations pause conv_123 -a agt_123

  $ chatbase conversations pause --conversation conv_123 -a agt_123
```

_See code: [src/commands/conversations/pause.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/conversations/pause.ts)_

## `chatbase conversations resume [CONVERSATIONID]`

Resume a paused or ended conversation (only API-source conversations can be resumed from ended)

```
USAGE
  $ chatbase conversations resume [CONVERSATIONID] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]
    [--agent-name <value> | -a <value>] [--conversation <value>]

ARGUMENTS
  [CONVERSATIONID]  Conversation ID (alternative to --conversation)

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --conversation=<value>  Conversation ID
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Resume a paused or ended conversation (only API-source conversations can be resumed from ended)

EXAMPLES
  $ chatbase conversations resume conv_123 -a agt_123

  $ chatbase conversations resume --conversation conv_123 -a agt_123
```

_See code: [src/commands/conversations/resume.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/conversations/resume.ts)_

## `chatbase conversations search [QUERY]`

Search an agent’s conversations by text, filters, or both

```
USAGE
  $ chatbase conversations search [QUERY] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>] [--limit <value>] [--cursor <value>] [--all] [--source <value>] [--sentiment <value>] [--topic
    <value>] [--user-id <value>] [--activity-state <value>] [--feedback <value>] [--escalated] [--action-type <value>]
    [--tool <value>] [--tool-outcome <value>] [--procedure <value>] [--procedure-outcome <value>] [--has-voice]
    [--start-date <value>] [--end-date <value>] [--updated-after <value>] [--updated-before <value>]

ARGUMENTS
  [QUERY]  Free-text search over messages and titles (omit to filter only)

FLAGS
  -a, --agent=<value>              Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                      Suppress non-essential output
      --action-type=<value>        Filter by action type that ran (comma-separated, e.g. collect-leads)
      --activity-state=<value>     Filter by state (comma-separated): ongoing, ended, taken_over, paused
      --agent-name=<value>         Agent display name (looked up to an ID)
      --all                        Fetch every page
      --cursor=<value>             Pagination cursor from a previous page; repeat the same QUERY and filters or the API
                                   rejects it
      --end-date=<value>           Created at or before this YYYY-MM-DD date (inclusive) or ISO 8601 date-time. Must
                                   fall inside the search window (conversations created since the 1st of the month 12
                                   months ago, UTC); use `conversations export` for older data.
      --escalated                  Only conversations escalated to a human (ticket or live-chat handoff)
      --feedback=<value>           Filter by message rating (comma-separated): positive, negative
      --[no-]has-voice             Only conversations with a voice session (--no-has-voice: only without)
      --limit=<value>              Maximum items per page (1–25, default 25)
      --no-color                   Disable colored output
      --no-input                   Never prompt; fail instead
      --procedure=<value>          Filter by procedure name that ran (comma-separated)
      --procedure-outcome=<value>  Filter by procedure run status (comma-separated); scoped to --procedure when set
      --sentiment=<value>          Filter by sentiment (comma-separated): positive, neutral, negative, unspecified
      --source=<value>             Filter by source (comma-separated, e.g. API,WhatsApp,"Widget or Iframe")
      --start-date=<value>         Created at or after this YYYY-MM-DD date or ISO 8601 date-time. Must fall inside the
                                   search window (conversations created since the 1st of the month 12 months ago, UTC);
                                   use `conversations export` for older data.
      --tool=<value>               Filter by tool name that was called (comma-separated)
      --tool-outcome=<value>       Filter by tool result status (comma-separated, e.g. error); scoped to --tool when set
      --topic=<value>              Filter by topic name (comma-separated), or "unspecified" for none
      --updated-after=<value>      Last active at or after this YYYY-MM-DD date or ISO 8601 date-time
      --updated-before=<value>     Last active at or before this YYYY-MM-DD date (inclusive) or ISO 8601 date-time. Must
                                   fall inside the search window (conversations created since the 1st of the month 12
                                   months ago, UTC); use `conversations export` for older data.
      --user-id=<value>            Filter by user ID (comma-separated)
      --verbose                    Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Search an agent’s conversations by text, filters, or both

  Search conversations across sources (narrow with --source). With QUERY, results are ranked by relevance and carry a
  matching snippet; without it, the most recently active come first. Filters combine with AND; comma-separated values
  within one filter combine with OR.

  Coverage: conversations created since the 1st of the month 12 months ago (UTC). Use `chatbase conversations export`
  for older conversations, and `conversations export --conversation <id>` to read a result’s full message history.

EXAMPLES
  $ chatbase conversations search "refund" -a agt_123

  $ chatbase conversations search -a agt_123 --source WhatsApp,Instagram --sentiment negative

  $ chatbase conversations search "cancel" -a agt_123 --escalated --updated-after 2026-09-01

  $ chatbase conversations search -a agt_123 --tool lookup_order --tool-outcome error --all --json
```

_See code: [src/commands/conversations/search.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/conversations/search.ts)_

## `chatbase conversations tool-result [CONVERSATIONID]`

Submit a client-side tool result to a chat turn

```
USAGE
  $ chatbase conversations tool-result [CONVERSATIONID] --tool-call-id <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-name <value> | -a <value>] [--conversation <value>] [--output <value>]

ARGUMENTS
  [CONVERSATIONID]  Conversation ID (alternative to --conversation)

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --conversation=<value>  Conversation ID
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --output=<value>        Result of executing the tool (inline JSON, @file, or @-); a value that is not valid JSON
                              is sent as a plain string
      --tool-call-id=<value>  (required) The toolCallId from the tool-call part in the chat response
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Submit a client-side tool result to a chat turn

  Submit the result of a client-side tool call so the paused chat turn can continue. The tool call ID comes from the
  tool-call part of the chat response that requested the execution.

EXAMPLES
  $ chatbase conversations tool-result conv_123 --tool-call-id tc_1 --output '{"temperature": 72}' -a agt_123

  $ chatbase conversations tool-result conv_123 --tool-call-id tc_1 --output @result.json -a agt_123

  $ chatbase conversations tool-result conv_123 --tool-call-id tc_1 -a agt_123
```

_See code: [src/commands/conversations/tool-result.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/conversations/tool-result.ts)_

## `chatbase events send TYPE`

Record an event about a person or a mission run. Missions use events to start, wake and end runs

```
USAGE
  $ chatbase events send TYPE [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value>
    | -a <value>] [--external-id <value>] [--email <value>] [--phone <value>] [--run-id <value>] [--effect
    wake|context|end_run] [--details <value>] [--properties <value>] [--idempotency-key <value>]

ARGUMENTS
  TYPE  Event name (letters, digits, _ . -, up to 100). A `custom.` prefix is optional

FLAGS
  -a, --agent=<value>            Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                    Suppress non-essential output
      --agent-name=<value>       Agent display name (looked up to an ID)
      --details=<value>          Short note for a run subject (max 500 chars)
      --effect=<option>          For --run-id only: wake the run, add to its context, or end it as succeeded
                                 <options: wake|context|end_run>
      --email=<value>            Person by email; the contact is created when new (exactly one subject flag)
      --external-id=<value>      Person to record the event about, by your own ID (exactly one of
                                 --external-id/--email/--phone/--run-id)
      --idempotency-key=<value>  Sending the same key again does nothing (max 200 chars)
      --no-color                 Disable colored output
      --no-input                 Never prompt; fail instead
      --phone=<value>            Person by phone number; the contact is created when new (exactly one subject flag)
      --properties=<value>       Event fields as a JSON object, at most 8 KB (inline, @file, or @- for stdin)
      --run-id=<value>           Mission run (UUID) to act on; requires --effect (exactly one subject flag)
      --verbose                  Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Record an event about a person or a mission run. Missions use events to start, wake and end runs

EXAMPLES
  $ chatbase events send trial_started --email ada@example.com --properties '{"plan":"pro"}' -a agt_123

  $ chatbase events send follow_up --run-id 6f1c2d3e-0000-4000-8000-000000000000 --effect wake -a agt_123
```

_See code: [src/commands/events/send.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/events/send.ts)_

## `chatbase health`

Check that the Chatbase API is reachable

```
USAGE
  $ chatbase health [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]

FLAGS
  -q, --quiet     Suppress non-essential output
      --no-color  Disable colored output
      --no-input  Never prompt; fail instead
      --verbose   Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Check that the Chatbase API is reachable

EXAMPLES
  $ chatbase health

  $ chatbase health --json
```

_See code: [src/commands/health.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/health.ts)_

## `chatbase help [COMMAND]`

Display help for chatbase.

```
USAGE
  $ chatbase help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for chatbase.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/6.2.58/src/commands/help.ts)_

## `chatbase helpdesk activity`

List Help Desk operator activity segments

```
USAGE
  $ chatbase helpdesk activity --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-name <value> | -a <value>] [--limit <value>] [--cursor <value>] [--all] [--timezone <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same dates and time zone or the API
                            rejects it
      --end-date=<value>    (required) Last day (YYYY-MM-DD), inclusive; not after today and at most 31 days from
                            --start-date counting both
      --limit=<value>       Maximum items per page (1–1000, default 100)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day (YYYY-MM-DD) in --timezone; at most 396 days ago
      --timezone=<value>    IANA time zone that decides where each day starts (default: this machine’s time zone)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List Help Desk operator activity segments

  One item per ticket, untracked, or idle stretch of the agent’s current operators, listed only in the day range where
  it started (days are in --timezone). Segments are unmerged and unrounded, so totals can differ slightly from the
  dashboard’s Activity export. An empty ENDED means the segment is still open. Both reports share a limit of 30 calls
  per 10 seconds per account.

EXAMPLES
  $ chatbase helpdesk activity -a agt_123 --start-date 2026-11-01 --end-date 2026-11-07

  $ chatbase helpdesk activity -a agt_123 --start-date 2026-11-01 --end-date 2026-11-01 --timezone America/New_York --all --json
```

_See code: [src/commands/helpdesk/activity.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/helpdesk/activity.ts)_

## `chatbase helpdesk attendance`

Show the Help Desk attendance report

```
USAGE
  $ chatbase helpdesk attendance --start-date <value> --end-date <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-name <value> | -a <value>] [--limit <value>] [--cursor <value>] [--all] [--timezone <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page; repeat the same dates and time zone or the API
                            rejects it
      --end-date=<value>    (required) Last day (YYYY-MM-DD), inclusive; not after today and at most 31 days from
                            --start-date counting both
      --limit=<value>       Maximum items per page (1–1000, default 100)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  (required) First day (YYYY-MM-DD) in --timezone; at most 396 days ago
      --timezone=<value>    IANA time zone that decides where each day starts (default: this machine’s time zone)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show the Help Desk attendance report

  One row per operator for each part of a shift, and for time logged outside shifts, per calendar day in --timezone.
  Matches the dashboard’s Attendance CSV export. A day that has not ended yet shows what has happened so far. Use --json
  for every metric. Both reports share a limit of 30 calls per 10 seconds per account.

EXAMPLES
  $ chatbase helpdesk attendance -a agt_123 --start-date 2026-11-01 --end-date 2026-11-07

  $ chatbase helpdesk attendance -a agt_123 --start-date 2026-11-01 --end-date 2026-11-30 --timezone Europe/Berlin --all --json
```

_See code: [src/commands/helpdesk/attendance.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/helpdesk/attendance.ts)_

## `chatbase helpdesk business-hours`

List the weekly business hours of an agent

```
USAGE
  $ chatbase helpdesk business-hours [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List the weekly business hours of an agent

  Shows the default weekly hours and each set a team uses. Holidays and exceptions are not included, so these hours
  alone can show a holiday as open: see `helpdesk business-hours exceptions`, or `helpdesk business-hours status` and
  `upcoming`, which apply them.

EXAMPLES
  $ chatbase helpdesk business-hours -a agt_123

  $ chatbase helpdesk business-hours -a agt_123 --json
```

_See code: [src/commands/helpdesk/business-hours/index.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/helpdesk/business-hours/index.ts)_

## `chatbase helpdesk business-hours exceptions`

List holidays and business-hours exceptions

```
USAGE
  $ chatbase helpdesk business-hours exceptions [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List holidays and business-hours exceptions

  Holidays and exceptions that change the weekly hours. When two cover the same date for a team, the first one applies.
  An empty HOURS means closed; TEAMS "all" applies to every team and to tickets with no team. `status` and `upcoming`
  already apply these.

EXAMPLES
  $ chatbase helpdesk business-hours exceptions -a agt_123
```

_See code: [src/commands/helpdesk/business-hours/exceptions.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/helpdesk/business-hours/exceptions.ts)_

## `chatbase helpdesk business-hours status`

Show whether support is open right now

```
USAGE
  $ chatbase helpdesk business-hours status [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--team-id <value>] [--at <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --at=<value>          ISO 8601 time to check, ending in Z or an offset such as +01:00 (year 2000-2999). Omit for
                            now
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --team-id=<value>     Use the hours of this team UUID (a team without its own hours follows the default). Omit for
                            the default hours
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show whether support is open right now

  Whether support is open and when that changes, with holidays and exceptions applied. Times are UTC; OPENS AT is empty
  while open (or if it does not open within 10 years), CLOSES AT is empty while closed (or if it stays open for more
  than 7 days).

EXAMPLES
  $ chatbase helpdesk business-hours status -a agt_123

  $ chatbase helpdesk business-hours status -a agt_123 --team-id 3f2c... --at 2026-12-25T10:00:00+01:00
```

_See code: [src/commands/helpdesk/business-hours/status.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/helpdesk/business-hours/status.ts)_

## `chatbase helpdesk business-hours upcoming`

Show the hours of each upcoming day

```
USAGE
  $ chatbase helpdesk business-hours upcoming [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--team-id <value>] [--day-count <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --day-count=<value>   [default: 7] Number of days to return, starting today
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --team-id=<value>     Use the hours of this team UUID (a team without its own hours follows the default). Omit for
                            the default hours
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show the hours of each upcoming day

  The hours of each day starting today, with holidays and exceptions applied. Dates are in the business-hours timezone.
  Closed days are included with empty HOURS; EXCEPTION names the holiday that sets the day, if any.

EXAMPLES
  $ chatbase helpdesk business-hours upcoming -a agt_123

  $ chatbase helpdesk business-hours upcoming -a agt_123 --day-count 30 --team-id 3f2c...
```

_See code: [src/commands/helpdesk/business-hours/upcoming.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/helpdesk/business-hours/upcoming.ts)_

## `chatbase helpdesk fields`

List custom ticket fields (and select options) usable as customFields keys

```
USAGE
  $ chatbase helpdesk fields [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List custom ticket fields (and select options) usable as customFields keys

EXAMPLES
  $ chatbase helpdesk fields -a agt_123
```

_See code: [src/commands/helpdesk/fields.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/helpdesk/fields.ts)_

## `chatbase helpdesk statuses`

List ticket statuses for an agent

```
USAGE
  $ chatbase helpdesk statuses [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List ticket statuses for an agent

EXAMPLES
  $ chatbase helpdesk statuses -a agt_123
```

_See code: [src/commands/helpdesk/statuses.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/helpdesk/statuses.ts)_

## `chatbase helpdesk teams`

List helpdesk teams for an agent

```
USAGE
  $ chatbase helpdesk teams [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List helpdesk teams for an agent

EXAMPLES
  $ chatbase helpdesk teams -a agt_123
```

_See code: [src/commands/helpdesk/teams.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/helpdesk/teams.ts)_

## `chatbase leads list`

List leads collected by an agent

```
USAGE
  $ chatbase leads list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--limit <value>] [--cursor <value>] [--all] [--start-date <value>] [--end-date <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page
      --end-date=<value>    Created before this YYYY-MM-DD date (UTC, day included) or ISO 8601 date-time
      --limit=<value>       Maximum items per page
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --start-date=<value>  Created after this YYYY-MM-DD date (UTC) or ISO 8601 date-time
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List leads collected by an agent

  Lists leads newest first, from the Collect Leads action, WhatsApp, Messenger and Instagram. Contact fields are empty
  when the agent redacts customer data. Collect data submissions are under `chatbase collected-data list`.

EXAMPLES
  $ chatbase leads list -a agt_123

  $ chatbase leads list -a agt_123 --start-date 2026-11-01 --end-date 2026-11-30

  $ chatbase leads list -a agt_123 --all --json
```

_See code: [src/commands/leads/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/leads/list.ts)_

## `chatbase messages feedback [MESSAGEID]`

Set or clear user feedback on an assistant message

```
USAGE
  $ chatbase messages feedback [MESSAGEID] --conversation <value> --rating positive|negative|clear [--json] [--plain]
    [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a <value>] [--message <value>]

ARGUMENTS
  [MESSAGEID]  Message ID (alternative to --message)

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --conversation=<value>  (required) Conversation ID
      --message=<value>       Message ID
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --rating=<option>       (required) Feedback value ("clear" removes existing feedback)
                              <options: positive|negative|clear>
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Set or clear user feedback on an assistant message

EXAMPLES
  $ chatbase messages feedback msg_1 --conversation conv_123 --rating positive -a agt_123

  $ chatbase messages feedback --conversation conv_123 --message msg_1 --rating clear -a agt_123
```

_See code: [src/commands/messages/feedback.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/messages/feedback.ts)_

## `chatbase messages list`

List messages in a conversation

```
USAGE
  $ chatbase messages list --conversation <value> [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]
    [--agent-name <value> | -a <value>] [--limit <value>] [--cursor <value>] [--all]

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --all                   Fetch every page
      --conversation=<value>  (required) Conversation ID
      --cursor=<value>        Pagination cursor from a previous page
      --limit=<value>         Maximum items per page
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List messages in a conversation

EXAMPLES
  $ chatbase messages list --conversation conv_123 -a agt_123

  $ chatbase messages list --conversation conv_123 -a agt_123 --all --json
```

_See code: [src/commands/messages/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/messages/list.ts)_

## `chatbase procedures create`

Create a procedure on the live agent. It starts disabled; enable it with `procedures update --status enabled` once every action its steps mention exists and is enabled.

```
USAGE
  $ chatbase procedures create --name <value> --trigger <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-name <value> | -a <value>] [--steps <value> | --step <value>...]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --name=<value>        (required) Name, 1-100 chars, no line breaks, unique per agent (case-insensitive)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --step=<value>...     One instruction step (repeatable, single line); shorthand for --steps without branches
      --steps=<value>       Steps as a JSON array (@file, @-, or inline): {"kind":"instruction","text":"..."} or
                            {"kind":"branch","branches":[{"condition","steps"}],"otherwise":{"steps"}}. Mention an
                            action as @action_name. REPLACES all steps on update
      --trigger=<value>     (required) When the agent should start the procedure (max 500 chars)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Create a procedure on the live agent. It starts disabled; enable it with `procedures update --status enabled` once
  every action its steps mention exists and is enabled.

EXAMPLES
  $ chatbase procedures create --name "Refund a recent order" --trigger "The customer asks for a refund" --step "Ask for the order number, then call @get_order" -a agt_123

  $ chatbase procedures create --name Refund --trigger "Refund request" --steps @steps.json -a agt_123
```

_See code: [src/commands/procedures/create.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/procedures/create.ts)_

## `chatbase procedures delete PROCEDUREID`

Delete a procedure and its run history from the live agent at once

```
USAGE
  $ chatbase procedures delete PROCEDUREID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  PROCEDUREID  Procedure ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Delete a procedure and its run history from the live agent at once

EXAMPLES
  $ chatbase procedures delete 0b8f3c1e-... -a agt_123
```

_See code: [src/commands/procedures/delete.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/procedures/delete.ts)_

## `chatbase procedures get PROCEDUREID`

Show one procedure, including its steps

```
USAGE
  $ chatbase procedures get PROCEDUREID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  PROCEDUREID  Procedure ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show one procedure, including its steps

EXAMPLES
  $ chatbase procedures get 0b8f3c1e-... -a agt_123
```

_See code: [src/commands/procedures/get.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/procedures/get.ts)_

## `chatbase procedures list`

List an agent's procedures, newest first (steps are not included; use `procedures get`)

```
USAGE
  $ chatbase procedures list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--limit <value>] [--cursor <value>] [--all]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page
      --limit=<value>       Maximum items per page
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List an agent's procedures, newest first (steps are not included; use `procedures get`)

EXAMPLES
  $ chatbase procedures list -a agt_123

  $ chatbase procedures list -a agt_123 --all --json
```

_See code: [src/commands/procedures/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/procedures/list.ts)_

## `chatbase procedures update PROCEDUREID`

Update a procedure's name, trigger, steps, or status. Omitted properties keep their value; steps replace all steps. Changes go live at once.

```
USAGE
  $ chatbase procedures update PROCEDUREID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>] [--steps <value> | --step <value>...] [--name <value>] [--trigger <value>] [--status
    enabled|disabled]

ARGUMENTS
  PROCEDUREID  Procedure ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --name=<value>        New name, 1-100 chars, no line breaks, unique per agent (case-insensitive)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --status=<option>     enabled or disabled (enabling needs every mentioned action to exist and be enabled)
                            <options: enabled|disabled>
      --step=<value>...     One instruction step (repeatable, single line); shorthand for --steps without branches
      --steps=<value>       Steps as a JSON array (@file, @-, or inline): {"kind":"instruction","text":"..."} or
                            {"kind":"branch","branches":[{"condition","steps"}],"otherwise":{"steps"}}. Mention an
                            action as @action_name. REPLACES all steps on update
      --trigger=<value>     When the agent should start the procedure (max 500 chars)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Update a procedure's name, trigger, steps, or status. Omitted properties keep their value; steps replace all steps.
  Changes go live at once.

EXAMPLES
  $ chatbase procedures update 0b8f3c1e-... --status enabled -a agt_123

  $ chatbase procedures update 0b8f3c1e-... --name "Refund request" --trigger "The customer wants their money back" -a agt_123

  $ chatbase procedures update 0b8f3c1e-... --steps @steps.json -a agt_123
```

_See code: [src/commands/procedures/update.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/procedures/update.ts)_

## `chatbase sources create`

Create a source: text/qna/link (JSON) or a file upload

```
USAGE
  $ chatbase sources create [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [-f <value>...] [--type text|qna|link | --file <value>] [--name <value>] [--content <value>] [--url
    <value>] [--link-type individual|sitemap|crawl] [--data <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -f, --field=<value>...    Set a body field: -f key=value (repeatable)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --content=<value>     Text content for --type text (@file, @-, or inline)
      --data=<value>        JSON body (@file, @-, or inline); per-type flags override matching keys
      --file=<value>        Path to a file to upload as a source (mutually exclusive with --type)
      --link-type=<option>  Link crawl mode for --type link
                            <options: individual|sitemap|crawl>
      --name=<value>        Source name (--type text/qna, or a file upload)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --type=<option>       JSON source type (mutually exclusive with --file)
                            <options: text|qna|link>
      --url=<value>         URL for --type link
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Create a source: text/qna/link (JSON) or a file upload

EXAMPLES
  $ chatbase sources create --type text --name Guide --content "hello" -a agt_123

  $ chatbase sources create --type link --url https://example.com --link-type crawl -a agt_123

  $ chatbase sources create --type qna --data '{"questions":["Q1"],"answer":"A1"}' -a agt_123

  $ chatbase sources create --file ./guide.pdf -a agt_123
```

_See code: [src/commands/sources/create.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/sources/create.ts)_

## `chatbase sources delete SOURCEID`

Delete a source

```
USAGE
  $ chatbase sources delete SOURCEID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  SOURCEID  Source ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Delete a source

EXAMPLES
  $ chatbase sources delete src_1 -a agt_1
```

_See code: [src/commands/sources/delete.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/sources/delete.ts)_

## `chatbase sources get SOURCEID`

Show one source

```
USAGE
  $ chatbase sources get SOURCEID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  SOURCEID  Source ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show one source

EXAMPLES
  $ chatbase sources get src_123 -a agt_123
```

_See code: [src/commands/sources/get.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/sources/get.ts)_

## `chatbase sources list`

List sources for an agent

```
USAGE
  $ chatbase sources list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--limit <value>] [--cursor <value>] [--all] [--type <value>] [--name <value>] [--status
    untrained|trained|toBeDeleted|updated|failed]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page
      --limit=<value>       Maximum items per page
      --name=<value>        Filter by source name
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --status=<option>     Filter by training status
                            <options: untrained|trained|toBeDeleted|updated|failed>
      --type=<value>        Filter by source type
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List sources for an agent

EXAMPLES
  $ chatbase sources list -a agt_123

  $ chatbase sources list -a agt_123 --all --json
```

_See code: [src/commands/sources/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/sources/list.ts)_

## `chatbase sources restore SOURCEID`

Deprecated: deletes are final, so this does nothing

```
USAGE
  $ chatbase sources restore SOURCEID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  SOURCEID  Source ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Deprecated: deletes are final, so this does nothing

EXAMPLES
  $ chatbase sources restore src_1 -a agt_1
```

_See code: [src/commands/sources/restore.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/sources/restore.ts)_

## `chatbase sources summary`

Show aggregated source counts and sizes for an agent

```
USAGE
  $ chatbase sources summary [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show aggregated source counts and sizes for an agent

EXAMPLES
  $ chatbase sources summary -a agt_123
```

_See code: [src/commands/sources/summary.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/sources/summary.ts)_

## `chatbase sources update SOURCEID`

Update an existing source (text, qna, link, or file)

```
USAGE
  $ chatbase sources update SOURCEID [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>] [-f <value>...] [--data <value> | --file <value>]

ARGUMENTS
  SOURCEID  Source ID

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -f, --field=<value>...    Set a body field: -f key=value (repeatable)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --data=<value>        JSON body for text/qna/link sources (@file, @-, or inline)
      --file=<value>        Path to a file to upload as a replacement (mutually exclusive with --data)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Update an existing source (text, qna, link, or file)

EXAMPLES
  $ chatbase sources update src_1 --data '{"type":"text","content":"new"}' -a agt_1

  $ chatbase sources update src_1 --file ./updated.pdf -a agt_1
```

_See code: [src/commands/sources/update.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/sources/update.ts)_

## `chatbase tickets create`

Create a helpdesk ticket

```
USAGE
  $ chatbase tickets create [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [-f <value>...] [--subject <value>] [--customer-name <value> --customer-email <value>] [--priority
    none|low|normal|high|urgent] [--tag <value>...] [--custom-field <value>...] [--note-author-id <value> --note]
    [--note-author-email <value> ] [--data <value>]

FLAGS
  -a, --agent=<value>              Agent ID (or set CHATBASE_AGENT_ID)
  -f, --field=<value>...           Set a body field: -f key=value (repeatable)
  -q, --quiet                      Suppress non-essential output
      --agent-name=<value>         Agent display name (looked up to an ID)
      --custom-field=<value>...    Custom field as key=value, key being a field id or name (repeatable; string values
                                   only, use --data for numbers, booleans, lists). See `chatbase helpdesk fields`
      --customer-email=<value>     Customer email — builds the required customer object (alternative to customer in
                                   --data)
      --customer-name=<value>      Customer display name, used only when the email creates a new customer record
      --data=<value>               JSON body (@file, @-, or inline). Fields: subject, description, descriptionType,
                                   descriptionAuthorId, descriptionAuthorEmail, customer, statusId, statusCategory,
                                   assigneeId, assigneeEmail, teamId, priority, tags, customFields
      --no-color                   Disable colored output
      --no-input                   Never prompt; fail instead
      --note                       Open the ticket with the description as an internal note (never sent to the customer)
                                   instead of a customer message. Needs --note-author-id or --note-author-email
      --note-author-email=<value>  Email of the team member who wrote the note (with --note; exclusive with
                                   --note-author-id)
      --note-author-id=<value>     Platform user id of the team member who wrote the note (with --note; exclusive with
                                   --note-author-email)
      --priority=<option>          Ticket priority (defaults to none when omitted)
                                   <options: none|low|normal|high|urgent>
      --subject=<value>            Ticket subject
      --tag=<value>...             Name of an existing tag to add (repeatable, max 20)
      --verbose                    Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Create a helpdesk ticket

EXAMPLES
  $ chatbase tickets create --subject "Export failing" -f description="Customer cannot export." --customer-email jane@example.com -a agt_123

  $ chatbase tickets create --subject "Export failing" --data '{"description":"Customer cannot export.","customer":{"email":"jane@example.com"}}' -a agt_123
```

_See code: [src/commands/tickets/create.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/tickets/create.ts)_

## `chatbase tickets get TICKETNUMBER`

Show one helpdesk ticket

```
USAGE
  $ chatbase tickets get TICKETNUMBER [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>]

ARGUMENTS
  TICKETNUMBER  Ticket number

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Show one helpdesk ticket

EXAMPLES
  $ chatbase tickets get 42 -a agt_123
```

_See code: [src/commands/tickets/get.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/tickets/get.ts)_

## `chatbase tickets list`

List helpdesk tickets for an agent

```
USAGE
  $ chatbase tickets list [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--limit <value>] [--cursor <value>] [--all] [--status <value>] [--priority <value>] [--channel <value>]
    [--assignee-id <value>] [--team-id <value>] [--customer-id <value>] [--created-after <value>] [--created-before
    <value>] [--sort-by createdAt|updatedAt|lastMessageAt] [--order asc|desc] [--include-total]

FLAGS
  -a, --agent=<value>           Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                   Suppress non-essential output
      --agent-name=<value>      Agent display name (looked up to an ID)
      --all                     Fetch every page
      --assignee-id=<value>     Filter by assignee UUID, or "none" for unassigned
      --channel=<value>         Filter by channel (comma-separated, e.g. email,api)
      --created-after=<value>   Only tickets created after this ISO 8601 date
      --created-before=<value>  Only tickets created before this ISO 8601 date
      --cursor=<value>          Pagination cursor from a previous page
      --customer-id=<value>     Filter by customer UUID (customer.id on a ticket)
      --include-total           Include pagination.total in the response
      --limit=<value>           Maximum items per page
      --no-color                Disable colored output
      --no-input                Never prompt; fail instead
      --order=<option>          Sort direction
                                <options: asc|desc>
      --priority=<value>        Filter by priority (comma-separated): none, low, normal, high, urgent
      --sort-by=<option>        Sort field
                                <options: createdAt|updatedAt|lastMessageAt>
      --status=<value>          Filter by status (comma-separated): new, on_you, on_customer, on_hold, closed,
                                cancelled, resolved
      --team-id=<value>         Filter by team UUID, or "none" for no team
      --verbose                 Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List helpdesk tickets for an agent

EXAMPLES
  $ chatbase tickets list -a agt_123

  $ chatbase tickets list -a agt_123 --status new,on_you

  $ chatbase tickets list -a agt_123 --priority high,urgent

  $ chatbase tickets list -a agt_123 --all --json
```

_See code: [src/commands/tickets/list.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/tickets/list.ts)_

## `chatbase tickets merge TICKETNUMBER`

Merge a ticket into another open ticket of the same customer (cannot be undone). Only email, API, agent-created and Chat Bubble tickets, or two tickets on the same messaging channel, can be merged.

```
USAGE
  $ chatbase tickets merge TICKETNUMBER --into <value> [--json] [--plain] [-q] [--verbose] [--no-input]
    [--no-color] [--agent-name <value> | -a <value>] [--confirm <value>] [--agent-email <value>]

ARGUMENTS
  TICKETNUMBER  Number of the ticket to merge (it gets closed)

FLAGS
  -a, --agent=<value>        Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                Suppress non-essential output
      --agent-email=<value>  Attribute the merge to the account member with this email; omitted or unknown = system
                             change
      --agent-name=<value>   Agent display name (looked up to an ID)
      --confirm=<value>      Confirm by repeating the number of the ticket to merge (required in scripts and CI)
      --into=<value>         (required) Number of the ticket to merge into; must be open and belong to the same customer
      --no-color             Disable colored output
      --no-input             Never prompt; fail instead
      --verbose              Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Merge a ticket into another open ticket of the same customer (cannot be undone). Only email, API, agent-created and
  Chat Bubble tickets, or two tickets on the same messaging channel, can be merged.

EXAMPLES
  $ chatbase tickets merge 42 --into 120 --confirm 42 -a agt_123

  $ chatbase tickets merge 42 --into 120 --confirm 42 --agent-email sam@example.com -a agt_123
```

_See code: [src/commands/tickets/merge.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/tickets/merge.ts)_

## `chatbase tickets messages [TICKETNUMBER]`

List a ticket's message thread

```
USAGE
  $ chatbase tickets messages [TICKETNUMBER] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]
    [--agent-name <value> | -a <value>] [--limit <value>] [--cursor <value>] [--all] [--ticket <value>] [--types
    <value>] [--order asc|desc]

ARGUMENTS
  [TICKETNUMBER]  Ticket number (alternative to --ticket)

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --all                 Fetch every page
      --cursor=<value>      Pagination cursor from a previous page
      --limit=<value>       Maximum items per page
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --order=<option>      Sort direction
                            <options: asc|desc>
      --ticket=<value>      Ticket number
      --types=<value>       Message types to include (comma-separated): reply, note, event (default: reply,note)
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List a ticket's message thread

EXAMPLES
  $ chatbase tickets messages 42 -a agt_123

  $ chatbase tickets messages 42 -a agt_123 --all --json
```

_See code: [src/commands/tickets/messages.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/tickets/messages.ts)_

## `chatbase tickets reply [TICKETNUMBER]`

Post an agent reply to a ticket's message thread

```
USAGE
  $ chatbase tickets reply [TICKETNUMBER] [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]
    [--agent-name <value> | -a <value>] [--ticket <value>] [--type reply|note] [-m <value>] [--attach <value>...]
    [--author-id <value>] [--author-email <value>]

ARGUMENTS
  [TICKETNUMBER]  Ticket number (alternative to --ticket)

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -m, --message=<value>       Message body as GitHub-flavored Markdown (may be omitted when --attach is given)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --attach=<value>...     File to attach; repeat for more (max 5 files, about 3 MB in total). Executables and files
                              whose content does not match their extension are rejected
      --author-email=<value>  Email of the team member the reply is attributed to (exactly one of
                              --author-id/--author-email)
      --author-id=<value>     Platform user id of the team member the reply is attributed to (exactly one of
                              --author-id/--author-email)
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --ticket=<value>        Ticket number
      --type=<option>         [default: reply] reply (default) is delivered to the customer; note is internal, never
                              delivered, and also works on closed or merged tickets
                              <options: reply|note>
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Post an agent reply to a ticket's message thread

EXAMPLES
  $ chatbase tickets reply 42 -m "On it" --author-email sam@example.com -a agt_123

  $ chatbase tickets reply 42 -m "See screenshots" --attach before.png --attach after.png --author-email sam@example.com -a agt_123

  $ chatbase tickets reply 42 -m "Called customer" --type note --author-email sam@example.com -a agt_123
```

_See code: [src/commands/tickets/reply.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/tickets/reply.ts)_

## `chatbase tickets search QUERY`

Search tickets by message content

```
USAGE
  $ chatbase tickets search QUERY [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>] [--limit <value>]

ARGUMENTS
  QUERY  Free-text search terms (matched against ticket messages)

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --limit=<value>       Number of results (1–50, default 20)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Search tickets by message content

EXAMPLES
  $ chatbase tickets search "refund not received" -a agt_123

  $ chatbase tickets search "refund" -a agt_123 --limit 10 --json
```

_See code: [src/commands/tickets/search.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/tickets/search.ts)_

## `chatbase tickets update TICKETNUMBER`

Update a ticket's status, assignee, team, priority, tags, and/or custom fields

```
USAGE
  $ chatbase tickets update TICKETNUMBER [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name
    <value> | -a <value>] [-f <value>...] [--priority none|low|normal|high|urgent] [--add-tag <value>...] [--remove-tag
    <value>...] [--custom-field <value>...] [--data <value>]

ARGUMENTS
  TICKETNUMBER  Ticket number

FLAGS
  -a, --agent=<value>            Agent ID (or set CHATBASE_AGENT_ID)
  -f, --field=<value>...         Set a body field: -f key=value (repeatable)
  -q, --quiet                    Suppress non-essential output
      --add-tag=<value>...       Name of a tag to add (repeatable, max 20)
      --agent-name=<value>       Agent display name (looked up to an ID)
      --custom-field=<value>...  Custom field as key=value, key being a field id or name (repeatable; string values
                                 only, use --data for numbers, booleans, lists, or null to clear). See `chatbase
                                 helpdesk fields`
      --data=<value>             JSON body (@file, @-, or inline). Fields: statusId, statusCategory, assigneeId,
                                 assigneeEmail, teamId, priority, addTags, removeTags, customFields, agentEmail
                                 (attribute the change to this agent; omitted or unknown = system)
      --no-color                 Disable colored output
      --no-input                 Never prompt; fail instead
      --priority=<option>        New ticket priority. Pass "none" to clear it.
                                 <options: none|low|normal|high|urgent>
      --remove-tag=<value>...    Name of a tag to remove (repeatable, max 20)
      --verbose                  Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Update a ticket's status, assignee, team, priority, tags, and/or custom fields

EXAMPLES
  $ chatbase tickets update 42 --data '{"statusCategory":"closed"}' -a agt_123

  $ chatbase tickets update 42 --priority urgent -a agt_123

  $ chatbase tickets update 42 --data '{"statusCategory":"closed","agentEmail":"sam@example.com"}' -a agt_123
```

_See code: [src/commands/tickets/update.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/tickets/update.ts)_

## `chatbase voice start`

Start a voice session

```
USAGE
  $ chatbase voice start [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>] [--conversation <value>] [--user <value>] [--timezone <value>]

FLAGS
  -a, --agent=<value>         Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet                 Suppress non-essential output
      --agent-name=<value>    Agent display name (looked up to an ID)
      --conversation=<value>  Conversation ID to reuse, grouping several sessions into one conversation (default: start
                              a new conversation)
      --no-color              Disable colored output
      --no-input              Never prompt; fail instead
      --timezone=<value>      [default: UTC] IANA timezone of the end user, used by the agent for time-aware answers
      --user=<value>          Your end-user ID; send a stable value so per-user voice limits apply (default: generated
                              per session)
      --verbose               Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Start a voice session

  Create a real-time voice session for an agent and print its credentials. Pass the response to the Chatbase Voice SDK
  (@chatbase-co/voice-sdk) in your client: the SDK connects, publishes the microphone, and the agent joins
  automatically. Requires a plan with voice mode enabled; voice minutes consume message credits. The participant token
  is abbreviated in the default output — use --json or --plain for the full value.

EXAMPLES
  $ chatbase voice start -a agt_123

  $ chatbase voice start --user user_42 --timezone Europe/Paris -a agt_123

  $ chatbase voice start --conversation 0b6a1f2e-7c3d-4a5b-8e9f-1a2b3c4d5e6f --json -a agt_123
```

_See code: [src/commands/voice/start.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/voice/start.ts)_

## `chatbase whatsapp send-template TEMPLATE`

Send an approved WhatsApp template message

```
USAGE
  $ chatbase whatsapp send-template TEMPLATE --to <value> [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color]
    [--agent-name <value> | -a <value>] [--from <value>] [--language <value>] [--variables <value>]

ARGUMENTS
  TEMPLATE  Name of the approved template

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --from=<value>        Which connected WhatsApp number to send from — optional when the agent has exactly one
      --language=<value>    Template language code (e.g. en_US) — optional when the template exists in a single language
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --to=<value>          (required) Recipient phone number in international format (digits with country code)
      --variables=<value>   Template variable values as JSON grouped by component (@file, @-, or inline), e.g.
                            '{"body":{"1":"Jane"}}'
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  Send an approved WhatsApp template message

  Send an approved WhatsApp template to a phone number from one of the agent’s connected numbers. No user ID is needed —
  a Chatbase user is resolved or created from the recipient number, and replies flow through the agent’s regular
  WhatsApp pipeline. Use `whatsapp templates` to see available templates and the variables each expects.

EXAMPLES
  $ chatbase whatsapp send-template order_update --to 14155552671 -a agt_123

  $ chatbase whatsapp send-template order_update --to 14155552671 --language en_US --variables '{"header":{"1":"#1042"},"body":{"1":"Jane","2":"Friday"}}' -a agt_123
```

_See code: [src/commands/whatsapp/send-template.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/whatsapp/send-template.ts)_

## `chatbase whatsapp templates`

List approved WhatsApp templates for an agent

```
USAGE
  $ chatbase whatsapp templates [--json] [--plain] [-q] [--verbose] [--no-input] [--no-color] [--agent-name <value> | -a
    <value>]

FLAGS
  -a, --agent=<value>       Agent ID (or set CHATBASE_AGENT_ID)
  -q, --quiet               Suppress non-essential output
      --agent-name=<value>  Agent display name (looked up to an ID)
      --no-color            Disable colored output
      --no-input            Never prompt; fail instead
      --verbose             Verbose diagnostics

OUTPUT FLAGS
  --json   Output raw API JSON
  --plain  Tab-separated output for scripts

DESCRIPTION
  List approved WhatsApp templates for an agent

  List the approved WhatsApp templates available to the agent, across all of its connected WhatsApp Business Accounts. A
  template can only be sent from a number on its own Business Account — pick a sender whose WABA matches the template’s
  WABA column.

EXAMPLES
  $ chatbase whatsapp templates -a agt_123

  $ chatbase whatsapp templates -a agt_123 --json
```

_See code: [src/commands/whatsapp/templates.ts](https://github.com/Chatbase-co/chatbase-cli/blob/v0.22.1/src/commands/whatsapp/templates.ts)_
<!-- commandsstop -->
