# Spec-driven development vs intent-driven development

Spec-driven development builds from a specification written up front, while intent-driven development builds from a short statement of what each module is for and how to tell it is right, kept beside the code. Specs in spec-driven tools vary in size and in how long they are kept; AIDE (aidemd), an intent-driven approach, caps each intent paragraph at one hundred words and checks the code against its outcomes in a QA stage. Both put a written artifact ahead of the code, and both pay for it in writing and review.

Updated 2026-11-27 · Lowmeadow LLC

## What spec-driven development means

Spec-driven development has an AI coding agent build from a written specification instead of a loose prompt. Birgitta Böckeler of Thoughtworks, writing on martinfowler.com on 2025-10-15, [splits the practice into three levels](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) (spec-first, spec-anchored and spec-as-source) and notes that the definition is still in flux. \[VERIFY: Böckeler's definition of each level; the research names the levels without defining them.\]

She compared three tools in that article. Kiro is an AWS-built IDE based on VS Code with a requirements, design and tasks flow. Spec-kit is GitHub's CLI toolkit. Tessl Framework was in private beta at the time and is the only one of the three aiming at spec-as-source. A separate academic paper frames the approach as making the specification the primary artifact.

The approach carries institutional weight. The [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar/techniques/spec-driven-development) lists spec-driven development as a technique, and Gartner published a note in April 2026 describing it as key to scaling AI-native software development. \[VERIFY: the exact Gartner document and its wording.\]

## What intent-driven development changes

Intent-driven development, as AIDE practises it, keeps a short [intent spec](https://aidemd.dev/docs/methodology/aide-spec/) in the folder of each module it governs. The spec holds the module's purpose in one paragraph of at most one hundred words, plus three to six desired outcomes and three to six undesired ones, the failure modes that look right and are not. The full definition is on the [intent-driven engineering page](https://aidemd.dev/learn/intent-driven-engineering/).

Specs form a [cascading intent tree](https://aidemd.dev/docs/methodology/cascading-alignment/): each child narrows its parent, and an aligner agent compares a child's outcomes against every ancestor's. A QA agent then checks the code against the outcomes, and when the code drifts from the intent, the code is what is wrong. Implementation detail lives in per-feature working files, brief.aide, plan.aide and todo.aide, which are deleted after QA passes.

## Is spec-driven development just waterfall?

Some practitioners describe spec-driven development as waterfall revisited, and a Hacker News thread frames it the same way. The objection is the familiar one against waterfall: specify first, build second. A Scrum.org post replies that spec-driven development is not waterfall unless you use it that way, so the criticism targets a practice, not a necessity.

Intent-driven engineering answers part of it. The spec is short, and when the intent changes the spec changes and the code follows; the plan, brief and todo files belong to one feature and are discarded after QA. It does not answer all of it. The pipeline is still staged, with spec, plan, build, QA and fix in order, and a spec comes before code. Research and synthesize are skipped when a feature does not need them; the spec stage is not. Whether this feels less like waterfall in practice is unmeasured. \[NEEDS COLLECTION: any study or user report comparing the two.\]

## Does spec-driven development produce too much markdown?

Böckeler reported that the spec-driven tools she tried produced too much markdown to review, gave a false sense of control, and were overkill for small tasks. That is a fair criticism from someone who used the tools, and it is a review cost, not a style complaint.

Intent-driven engineering limits the size of what stays. The brevity contract caps the intent paragraph at one hundred words and targets about 150 lines per spec file, and agents read the nearest spec and its ancestors rather than everything. It does not remove the cost. A feature still produces working files while it runs, and a person still has to judge whether the spec is right: a passing [QA check](https://aidemd.dev/docs/methodology/automated-qa/) shows the code matches the spec as written, not that the spec is correct. No review-load measurement was found for either approach. \[NEEDS COLLECTION: review time per feature under each approach.\]

## How to choose between spec-driven and intent-driven development

The two overlap more than the names suggest: both make a written artifact the starting point and both ask a person to write and judge it. Choose on what you need around that artifact.

- If you want a specific tool's flow, such as an IDE with requirements, design and tasks or a CLI toolkit, compare the tools on the [spec-kit alternatives page](https://aidemd.dev/learn/spec-kit-alternatives/).
- If you want one short spec per module, checked against its ancestors and verified by a separate QA stage, intent-driven development is built for that.
- If you work in Claude Code, the intent-driven AIDE pipeline agents install into the project's .claude/agents/aide/ folder; for other environments the support is unknown. \[VERIFY: supported clients.\]
- The [methodology docs](https://aidemd.dev/docs/methodology/) cover the format and the pipeline in full.

Spec-driven development and intent-driven development compared on seven dimensions

| Dimension | Spec-driven development | Intent-driven development (AIDE) |
| --- | --- | --- |
| Role of the spec | The specification is the primary artifact the agent builds from. How long it is kept depends on the level: spec-first, spec-anchored or spec-as-source. [VERIFY: level definitions] | The intent spec is the contract and the code is its current expression; when code drifts from the intent, the code is wrong. |
| What the spec says | Varies by tool; Kiro uses requirements, design and tasks. | What a module is for, plus desired and undesired outcomes. Type shapes and exact strings go in a separate brief that is deleted after QA. |
| Keeping spec and code in step | unknown | An aligner agent checks each spec against its ancestors; a QA agent checks code against outcomes and writes a todo list of the drift it finds. |
| Review load | Böckeler reported that the tools she tried produced too much markdown to review. | Size caps on the spec and per-feature files deleted after QA limit what stays; no review-load measurement was found. [NEEDS COLLECTION] |
| Fit for small tasks | Böckeler found the tools she tried overkill for small tasks. | unknown. The pipeline has several stages; research and synthesize are skipped when a feature does not need them. |
| What both still cost | A person writes and judges the spec; Böckeler reported a false sense of control. | A person writes and judges the intent spec. The QA stage exists because agent output drifts from the spec, so a pass shows the code matches the spec as written, not that the spec is right. |
| Independent evidence | Listed as a technique on the Thoughtworks Technology Radar; a Gartner note is cited. [VERIFY: exact Gartner document and date] No verified study of defect outcomes was found. | None found. [NEEDS COLLECTION] |

## Related

- [Intent-driven engineering, defined](https://aidemd.dev/learn/intent-driven-engineering/)
- [Spec-kit alternatives compared](https://aidemd.dev/learn/spec-kit-alternatives/)
- [The intent-driven methodology docs](https://aidemd.dev/docs/methodology/)
