# MCP server for development workflow: install and first run

@aidemd-mcp/server is the MCP server for aidemd, the intent-driven engineering method. An MCP server gives an AI coding agent tools it can call; this one lets agents find and read a project's .aide intent specs, check their layout and install aidemd's files, so each session works from the same specs.

Updated 2026-11-27 · Lowmeadow LLC

## Install the MCP server for your development workflow

Run one command from the root of the project you want to set up. It fetches the latest @aidemd-mcp/server release with npx and runs its init step in the folder you run it from.

```bash
npx -y @aidemd-mcp/server@latest init
```

The init step installs the server globally with npm i -g @aidemd-mcp/server and writes the project's .mcp.json entry as the global aidemd-mcp command, so later sessions start the server without npx. The @latest tag resolves to the newest published release each time you run it.

To wire it by hand instead, run npm i -g @aidemd-mcp/server, then claude mcp add aide -- aidemd-mcp. The server runs under the name aide, so agents call its tools as mcp\_\_aide\_\_ followed by the tool name. Start a new session afterwards so the client loads the entry. \[VERIFY\]

## What the MCP server install sets up in your project

The documentation for the aide\_init tool lists what an install writes, one category at a time, in this order:

- the methodology docs, under .aide/docs
- the tool and hook reference, under .aide/reference
- slash commands, agents and skills
- the MCP entry in the project's config
- a brain config, created only when none exists
- IDE support
- Claude Code hooks
- a README badge

A category with only new files is written without asking. A category that would overwrite a file waits for your yes, and an existing brain config or session record is never replaced. Framework, MCP merge, brain folder and IDE choice are always asked. This list comes from the aide\_init tool docs; whether the init command writes exactly the same set is \[VERIFY\].

## First run: what happens when you type /aide

In a session in the project, type /aide. The command is a router: it invokes the observer skill first, then the orchestrator skill. The orchestrator boots before it reads your request:

- It calls aide\_info, the boot-time report.
- If the brain is not wired, it stops and hands off to /aide:brain config.
- If the server or the project's files are behind, it asks whether to upgrade.
- It reads the methodology docs, runs aide\_discover and reads .aide/session.aide.
- It lists the project's open kanban tasks, and says so if the board is unreachable.

Only then does it act on your request, and it only dispatches: it delegates the work to subagents. What follows boot is the spec-to-QA pipeline, covered on the [Claude Code subagents pipeline](https://aidemd.dev/learn/claude-code-subagents-pipeline/) page.

## The tools this MCP server exposes

The @aidemd-mcp/server package runs as an MCP server named aide, and agents call each tool as mcp\_\_aide\_\_ followed by its name. It exposes fourteen tools, listed here as the tools reference lists them:

- aide\_info: boot-time report
- aide\_discover: maps where specs live
- aide\_read: reads one .aide file
- aide\_inspect: a code symbol's documentation and signature
- aide\_validate: health check of the spec layout
- aide\_scaffold: creates a blank working file
- aide\_frontmatter: reads or moves alignment and status
- aide\_cleanup: removes a closed module's plan files
- aide\_brain: reads the brain config
- aide\_init: installs into a project
- aide\_upgrade: applies confirmed upgrades
- aide\_observer\_start: starts the observer
- aide\_observer\_event: reports one action
- aide\_observer\_end\_session: ends another open session

Each tool has its own page covering when to call it, what it takes and what it returns, in the [tools reference](https://aidemd.dev/docs/tools/).

## Which MCP clients the server supports

The install step takes a framework option with four values: claude, cursor, windsurf and copilot. It overrides detection of which one a project uses. For VS Code, the install returns a command for the agent to run. The manual route above uses claude mcp add, a Claude Code command.

The hooks that feed the observer are Claude Code only, and the install wires them with no extra configuration. Whether Cursor, Windsurf and Copilot run the server and its commands to the same extent as Claude Code is \[VERIFY\]. Until the docs settle it, this page names no other client as supported.

The package is open source under the MIT license. It runs locally, needs no account, sends no telemetry, and runs on Windows, macOS and Linux.

## Related

- [Claude Code subagents pipeline](https://aidemd.dev/learn/claude-code-subagents-pipeline/)
- [aidemd docs](https://aidemd.dev/docs/)
