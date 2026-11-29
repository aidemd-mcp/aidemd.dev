# What is intent-driven engineering?

Intent-driven engineering is a way of building software in which a short written statement of intent, covering what a module is for and what success and failure look like, is the contract that planning, building and testing all work from. When the code drifts from the intent, the code is wrong, and the code is what gets fixed.

Updated 2026-11-27 · Lowmeadow LLC

## What intent-driven engineering means in practice

Intent-driven engineering puts the reason for a piece of software ahead of its code, its tests and its prompts. Before anything is built, the intent is written down in a short document that lives beside the code it governs. That document says what the module is for, what a good result looks like and which almost-right results count as failures. Architects plan from it, implementors build from it and QA checks the result against it. When the intent changes, the code changes. When the code and the intent disagree, the code is wrong.

The code is treated as the current expression of the intent, not as the durable asset. The intent persists, and the code is rewritten when the intent moves.

## Intent-driven development: the working loop

Intent-driven development is the day-to-day loop that follows from that idea. The intent is written first, from an interview with the person who owns the work. One agent turns it into a plan. Another builds from the plan, and a third checks the result against the spec's outcomes. Each agent starts with fresh context, so what passes between steps is a file, not a conversation. QA does not ask whether the code looks right. It asks whether the code satisfies every desired outcome and trips none of the undesired ones, and anything it finds goes into a to-do list that is fixed one item at a time. Build starts only once the plan is approved. AIDE (Autonomous Intent-Driven Engineering) is one open source implementation of this loop.

## Glossary of intent-driven engineering terms

- **Intent spec**: A short file, named .aide, that sits in the folder of the module it governs. It holds a purpose of at most 100 words plus desired and undesired outcomes. [Intent spec reference](https://aidemd.dev/docs/methodology/aide-spec/).
- **Cascading intent tree**: The hierarchy of intent specs in a project: a root spec at .aide/intent.aide and a spec per module below it, each narrowing its parent. An aligner agent checks that no child contradicts an ancestor. [Cascading alignment](https://aidemd.dev/docs/methodology/cascading-alignment/).
- **Outcomes**: The falsifiable success and failure criteria in an intent spec. Desired outcomes are the target. Undesired outcomes are the tripwire for almost-right results that pass tests. QA measures the code against both lists. [Outcomes reference](https://aidemd.dev/docs/methodology/aide-spec/).
- **Brain**: The external, team-shareable knowledge store, such as a personal knowledge base or a team wiki, that holds durable domain research and the coding playbook so neither bloats the repository. [Brain reference](https://aidemd.dev/docs/methodology/brain-aide/).
- **Pipeline stages**: The ordered phases the orchestrator drives: spec, research, synthesize, plan, build, QA and fix. Research and synthesize run only when a feature needs them. Each phase hands on through files. [Orchestrator command](https://aidemd.dev/docs/commands/aide/).

## Intent-driven engineering and spec-driven development

People who search for spec-driven development are often after the same thing: a written artifact that agents work from instead of an ad hoc prompt. Birgitta Böckeler of Thoughtworks split spec-driven development into three levels in an article dated 2025-10-15: spec-first, spec-anchored and spec-as-source. Kiro, spec-kit and Tessl are the three tools that article compares. There is no standard definition of intent-driven development, and some authors treat spec-driven development as a subset of it. The AIDE repository describes itself as intent-driven development with .aide spec files rather than as spec-driven. In AIDE's vocabulary the unit is the intent spec, a statement of purpose with desired and undesired outcomes. For a side-by-side view of the two, read [spec-driven versus intent-driven development](https://aidemd.dev/learn/spec-driven-vs-intent-driven-development/).

## Is intent-driven development just waterfall with more markdown?

The criticism is fair to raise. Böckeler found that the spec-driven tools she examined, Kiro, spec-kit and Tessl, produced a lot of markdown to review and a false sense of control, and that they were overkill for small tasks. Commentators call the approach waterfall revisited, and a Scrum.org post replies that it is not waterfall unless it is used that way. Intent-driven engineering answers part of this. Its specs are capped: an intent is at most 100 words, and a spec file aims for about 150 lines. Specs are written iteratively and change as outcomes change, and a feature that needs no research or synthesis skips those stages. It does not answer all of it. An intent spec is still text that a person must read and keep current, and no source reviewed for this page measures whether short specs reduce review load \[VERIFY\].

## How to start with intent-driven engineering

Start with the root intent: one short spec for the whole project, stating its purpose and the outcomes every part must serve. In an AIDE (Autonomous Intent-Driven Engineering) project, the first run of the /aide command interviews you and writes it to .aide/intent.aide. Then agree the folder structure before writing any module spec, because a spec's folder is its scope and its parent folder's spec is the intent it narrows. Write each module's spec next to its code, parents before children. Plan, build and check each module against its own outcomes. Installing AIDE adds the methodology and its agents to a project, and it does not write the project's intent for you. The install command is on the page about the [MCP server for development workflow](https://aidemd.dev/learn/mcp-server-for-development-workflow/).

## Frequently asked questions

### What is intent-driven engineering?

Intent-driven engineering is a way of building software in which a short written statement of intent is the contract that planning, building and testing work from. The intent says what a module is for and which results count as success or failure, and when the code drifts from it, the code is what gets fixed.

### What is the difference between intent-driven and spec-driven development?

Both put a written artifact in front of the coding agent. There is no standard definition of intent-driven development, and some authors treat spec-driven development as a subset of it. In AIDE (Autonomous Intent-Driven Engineering) the artifact is an intent spec holding a purpose plus desired and undesired outcomes. A full comparison is on the page about [spec-driven versus intent-driven development](https://aidemd.dev/learn/spec-driven-vs-intent-driven-development/).

### Is intent-driven development just waterfall?

Critics say spec-driven approaches revisit waterfall and produce too much markdown to review, while a Scrum.org post replies that they are not waterfall unless used that way. Intent-driven engineering keeps specs short, with an intent of at most 100 words, and revises them as outcomes change. Whether this lowers review load is not measured in the sources reviewed \[VERIFY\].

### How do I start with intent-driven engineering?

Write one short root intent for the project, agree the folder structure, then write a spec for each module next to its code and check the result against its outcomes. AIDE (Autonomous Intent-Driven Engineering) follows this flow: its /aide command interviews you and writes the root intent on the first run.

## Related

- [Spec-driven vs intent-driven development](https://aidemd.dev/learn/spec-driven-vs-intent-driven-development/)
- [Claude Code subagents pipeline](https://aidemd.dev/learn/claude-code-subagents-pipeline/)
- [Open source agentic SDLC framework](https://aidemd.dev/learn/open-source-agentic-sdlc-framework/)
- [Intent-driven methodology docs](https://aidemd.dev/docs/methodology/)
- [Intent spec reference](https://aidemd.dev/docs/methodology/aide-spec/)
