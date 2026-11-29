// /learn — page data, generated from content/*.md by gen_content.py. Do not edit by hand:
// change the markdown and regenerate. Text is verbatim; markdown escapes are removed.
// Block kinds: h1 p meta h2 h3 ul gloss table code. Inline tokens: "text" | {a,t} link | {b} bold | {m} review marker.
// LEARN_INDEX.updated is the newest article date (the index has no date of its own in content/; see handoff Open items).

const LEARN_INDEX = {
  "crumb": "learn",
  "href": "https://aidemd.dev/learn/",
  "title": "Intent-driven engineering guides and comparisons",
  "answer": "These six pages answer what intent-driven engineering is, how it differs from spec-driven development, which spec-kit alternatives exist, how a Claude Code subagents pipeline runs, how to install the AIDE MCP server (intent-driven, aidemd), and how it maps to an agentic SDLC.",
  "updated": "2026-11-27",
  "by": "Lowmeadow LLC"
};

const LEARN_PAGES = [
 {
  "slug": "intent-driven-engineering",
  "crumb": "intent-driven engineering",
  "href": "https://aidemd.dev/learn/intent-driven-engineering/",
  "title": "What is intent-driven engineering?",
  "excerpt": "Intent-driven engineering is a way of building software in which a short written statement of intent, covering what a module is for and what success and failure look like, is the contract that planning, building and testing all work from.",
  "blocks": [
   {
    "k": "h1",
    "c": [
     "What is intent-driven engineering?"
    ]
   },
   {
    "k": "p",
    "c": [
     "Intent-driven engineering is a way of building software in which a short written statement of intent, covering what a module is for and what success and failure look like, is the contract that planning, building and testing all work from. When the code drifts from the intent, the code is wrong, and the code is what gets fixed."
    ]
   },
   {
    "k": "meta",
    "date": "2026-11-27",
    "by": "Lowmeadow LLC"
   },
   {
    "k": "h2",
    "id": "what-intent-driven-engineering-means-in-practice",
    "c": [
     "What intent-driven engineering means in practice"
    ]
   },
   {
    "k": "p",
    "c": [
     "Intent-driven engineering puts the reason for a piece of software ahead of its code, its tests and its prompts. Before anything is built, the intent is written down in a short document that lives beside the code it governs. That document says what the module is for, what a good result looks like and which almost-right results count as failures. Architects plan from it, implementors build from it and QA checks the result against it. When the intent changes, the code changes. When the code and the intent disagree, the code is wrong."
    ]
   },
   {
    "k": "p",
    "c": [
     "The code is treated as the current expression of the intent, not as the durable asset. The intent persists, and the code is rewritten when the intent moves."
    ]
   },
   {
    "k": "h2",
    "id": "intent-driven-development-the-working-loop",
    "c": [
     "Intent-driven development: the working loop"
    ]
   },
   {
    "k": "p",
    "c": [
     "Intent-driven development is the day-to-day loop that follows from that idea. The intent is written first, from an interview with the person who owns the work. One agent turns it into a plan. Another builds from the plan, and a third checks the result against the spec's outcomes. Each agent starts with fresh context, so what passes between steps is a file, not a conversation. QA does not ask whether the code looks right. It asks whether the code satisfies every desired outcome and trips none of the undesired ones, and anything it finds goes into a to-do list that is fixed one item at a time. Build starts only once the plan is approved. AIDE (Autonomous Intent-Driven Engineering) is one open source implementation of this loop."
    ]
   },
   {
    "k": "h2",
    "id": "glossary-of-intent-driven-engineering-terms",
    "c": [
     "Glossary of intent-driven engineering terms"
    ]
   },
   {
    "k": "gloss",
    "items": [
     {
      "id": "intent-spec",
      "term": "Intent spec",
      "c": [
       "A short file, named .aide, that sits in the folder of the module it governs. It holds a purpose of at most 100 words plus desired and undesired outcomes. ",
       {
        "a": "https://aidemd.dev/docs/methodology/aide-spec/",
        "t": "Intent spec reference"
       },
       "."
      ]
     },
     {
      "id": "cascading-intent-tree",
      "term": "Cascading intent tree",
      "c": [
       "The hierarchy of intent specs in a project: a root spec at .aide/intent.aide and a spec per module below it, each narrowing its parent. An aligner agent checks that no child contradicts an ancestor. ",
       {
        "a": "https://aidemd.dev/docs/methodology/cascading-alignment/",
        "t": "Cascading alignment"
       },
       "."
      ]
     },
     {
      "id": "outcomes",
      "term": "Outcomes",
      "c": [
       "The falsifiable success and failure criteria in an intent spec. Desired outcomes are the target. Undesired outcomes are the tripwire for almost-right results that pass tests. QA measures the code against both lists. ",
       {
        "a": "https://aidemd.dev/docs/methodology/aide-spec/",
        "t": "Outcomes reference"
       },
       "."
      ]
     },
     {
      "id": "brain",
      "term": "Brain",
      "c": [
       "The external, team-shareable knowledge store, such as a personal knowledge base or a team wiki, that holds durable domain research and the coding playbook so neither bloats the repository. ",
       {
        "a": "https://aidemd.dev/docs/methodology/brain-aide/",
        "t": "Brain reference"
       },
       "."
      ]
     },
     {
      "id": "pipeline-stages",
      "term": "Pipeline stages",
      "c": [
       "The ordered phases the orchestrator drives: spec, research, synthesize, plan, build, QA and fix. Research and synthesize run only when a feature needs them. Each phase hands on through files. ",
       {
        "a": "https://aidemd.dev/docs/commands/aide/",
        "t": "Orchestrator command"
       },
       "."
      ]
     }
    ]
   },
   {
    "k": "h2",
    "id": "intent-driven-engineering-and-spec-driven-development",
    "c": [
     "Intent-driven engineering and spec-driven development"
    ]
   },
   {
    "k": "p",
    "c": [
     "People who search for spec-driven development are often after the same thing: a written artifact that agents work from instead of an ad hoc prompt. Birgitta Böckeler of Thoughtworks split spec-driven development into three levels in an article dated 2025-10-15: spec-first, spec-anchored and spec-as-source. Kiro, spec-kit and Tessl are the three tools that article compares. There is no standard definition of intent-driven development, and some authors treat spec-driven development as a subset of it. The AIDE repository describes itself as intent-driven development with .aide spec files rather than as spec-driven. In AIDE's vocabulary the unit is the intent spec, a statement of purpose with desired and undesired outcomes. For a side-by-side view of the two, read ",
     {
      "a": "https://aidemd.dev/learn/spec-driven-vs-intent-driven-development/",
      "t": "spec-driven versus intent-driven development"
     },
     "."
    ]
   },
   {
    "k": "h2",
    "id": "is-intent-driven-development-just-waterfall-with-more-markdown",
    "c": [
     "Is intent-driven development just waterfall with more markdown?"
    ]
   },
   {
    "k": "p",
    "c": [
     "The criticism is fair to raise. Böckeler found that the spec-driven tools she examined, Kiro, spec-kit and Tessl, produced a lot of markdown to review and a false sense of control, and that they were overkill for small tasks. Commentators call the approach waterfall revisited, and a Scrum.org post replies that it is not waterfall unless it is used that way. Intent-driven engineering answers part of this. Its specs are capped: an intent is at most 100 words, and a spec file aims for about 150 lines. Specs are written iteratively and change as outcomes change, and a feature that needs no research or synthesis skips those stages. It does not answer all of it. An intent spec is still text that a person must read and keep current, and no source reviewed for this page measures whether short specs reduce review load ",
     {
      "m": "[VERIFY]"
     },
     "."
    ]
   },
   {
    "k": "h2",
    "id": "how-to-start-with-intent-driven-engineering",
    "c": [
     "How to start with intent-driven engineering"
    ]
   },
   {
    "k": "p",
    "c": [
     "Start with the root intent: one short spec for the whole project, stating its purpose and the outcomes every part must serve. In an AIDE (Autonomous Intent-Driven Engineering) project, the first run of the /aide command interviews you and writes it to .aide/intent.aide. Then agree the folder structure before writing any module spec, because a spec's folder is its scope and its parent folder's spec is the intent it narrows. Write each module's spec next to its code, parents before children. Plan, build and check each module against its own outcomes. Installing AIDE adds the methodology and its agents to a project, and it does not write the project's intent for you. The install command is on the page about the ",
     {
      "a": "https://aidemd.dev/learn/mcp-server-for-development-workflow/",
      "t": "MCP server for development workflow"
     },
     "."
    ]
   },
   {
    "k": "h2",
    "id": "frequently-asked-questions",
    "c": [
     "Frequently asked questions"
    ]
   },
   {
    "k": "h3",
    "id": "what-is-intent-driven-engineering",
    "c": [
     "What is intent-driven engineering?"
    ]
   },
   {
    "k": "p",
    "c": [
     "Intent-driven engineering is a way of building software in which a short written statement of intent is the contract that planning, building and testing work from. The intent says what a module is for and which results count as success or failure, and when the code drifts from it, the code is what gets fixed."
    ]
   },
   {
    "k": "h3",
    "id": "what-is-the-difference-between-intent-driven-and-spec-driven-development",
    "c": [
     "What is the difference between intent-driven and spec-driven development?"
    ]
   },
   {
    "k": "p",
    "c": [
     "Both put a written artifact in front of the coding agent. There is no standard definition of intent-driven development, and some authors treat spec-driven development as a subset of it. In AIDE (Autonomous Intent-Driven Engineering) the artifact is an intent spec holding a purpose plus desired and undesired outcomes. A full comparison is on the page about ",
     {
      "a": "https://aidemd.dev/learn/spec-driven-vs-intent-driven-development/",
      "t": "spec-driven versus intent-driven development"
     },
     "."
    ]
   },
   {
    "k": "h3",
    "id": "is-intent-driven-development-just-waterfall",
    "c": [
     "Is intent-driven development just waterfall?"
    ]
   },
   {
    "k": "p",
    "c": [
     "Critics say spec-driven approaches revisit waterfall and produce too much markdown to review, while a Scrum.org post replies that they are not waterfall unless used that way. Intent-driven engineering keeps specs short, with an intent of at most 100 words, and revises them as outcomes change. Whether this lowers review load is not measured in the sources reviewed ",
     {
      "m": "[VERIFY]"
     },
     "."
    ]
   },
   {
    "k": "h3",
    "id": "how-do-i-start-with-intent-driven-engineering",
    "c": [
     "How do I start with intent-driven engineering?"
    ]
   },
   {
    "k": "p",
    "c": [
     "Write one short root intent for the project, agree the folder structure, then write a spec for each module next to its code and check the result against its outcomes. AIDE (Autonomous Intent-Driven Engineering) follows this flow: its /aide command interviews you and writes the root intent on the first run."
    ]
   },
   {
    "k": "h2",
    "id": "related",
    "c": [
     "Related"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "a": "https://aidemd.dev/learn/spec-driven-vs-intent-driven-development/",
       "t": "Spec-driven vs intent-driven development"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/learn/claude-code-subagents-pipeline/",
       "t": "Claude Code subagents pipeline"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/learn/open-source-agentic-sdlc-framework/",
       "t": "Open source agentic SDLC framework"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/docs/methodology/",
       "t": "Intent-driven methodology docs"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/docs/methodology/aide-spec/",
       "t": "Intent spec reference"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "spec-driven-vs-intent-driven-development",
  "crumb": "spec-driven vs intent-driven development",
  "href": "https://aidemd.dev/learn/spec-driven-vs-intent-driven-development/",
  "title": "Spec-driven development vs intent-driven development",
  "excerpt": "Spec-driven development builds from a specification written up front, while intent-driven development builds from a short statement of what each module is for and how to tell it is right, kept beside the code.",
  "blocks": [
   {
    "k": "h1",
    "c": [
     "Spec-driven development vs intent-driven development"
    ]
   },
   {
    "k": "p",
    "c": [
     "Spec-driven development builds from a specification written up front, while intent-driven development builds from a short statement of what each module is for and how to tell it is right, kept beside the code. Specs in spec-driven tools vary in size and in how long they are kept; AIDE (aidemd), an intent-driven approach, caps each intent paragraph at one hundred words and checks the code against its outcomes in a QA stage. Both put a written artifact ahead of the code, and both pay for it in writing and review."
    ]
   },
   {
    "k": "meta",
    "date": "2026-11-27",
    "by": "Lowmeadow LLC"
   },
   {
    "k": "h2",
    "id": "what-spec-driven-development-means",
    "c": [
     "What spec-driven development means"
    ]
   },
   {
    "k": "p",
    "c": [
     "Spec-driven development has an AI coding agent build from a written specification instead of a loose prompt. Birgitta Böckeler of Thoughtworks, writing on martinfowler.com on 2025-10-15, ",
     {
      "a": "https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html",
      "t": "splits the practice into three levels"
     },
     " (spec-first, spec-anchored and spec-as-source) and notes that the definition is still in flux. ",
     {
      "m": "[VERIFY: Böckeler's definition of each level; the research names the levels without defining them.]"
     }
    ]
   },
   {
    "k": "p",
    "c": [
     "She compared three tools in that article. Kiro is an AWS-built IDE based on VS Code with a requirements, design and tasks flow. Spec-kit is GitHub's CLI toolkit. Tessl Framework was in private beta at the time and is the only one of the three aiming at spec-as-source. A separate academic paper frames the approach as making the specification the primary artifact."
    ]
   },
   {
    "k": "p",
    "c": [
     "The approach carries institutional weight. The ",
     {
      "a": "https://www.thoughtworks.com/radar/techniques/spec-driven-development",
      "t": "Thoughtworks Technology Radar"
     },
     " lists spec-driven development as a technique, and Gartner published a note in April 2026 describing it as key to scaling AI-native software development. ",
     {
      "m": "[VERIFY: the exact Gartner document and its wording.]"
     }
    ]
   },
   {
    "k": "h2",
    "id": "what-intent-driven-development-changes",
    "c": [
     "What intent-driven development changes"
    ]
   },
   {
    "k": "p",
    "c": [
     "Intent-driven development, as AIDE practises it, keeps a short ",
     {
      "a": "https://aidemd.dev/docs/methodology/aide-spec/",
      "t": "intent spec"
     },
     " in the folder of each module it governs. The spec holds the module's purpose in one paragraph of at most one hundred words, plus three to six desired outcomes and three to six undesired ones, the failure modes that look right and are not. The full definition is on the ",
     {
      "a": "https://aidemd.dev/learn/intent-driven-engineering/",
      "t": "intent-driven engineering page"
     },
     "."
    ]
   },
   {
    "k": "p",
    "c": [
     "Specs form a ",
     {
      "a": "https://aidemd.dev/docs/methodology/cascading-alignment/",
      "t": "cascading intent tree"
     },
     ": each child narrows its parent, and an aligner agent compares a child's outcomes against every ancestor's. A QA agent then checks the code against the outcomes, and when the code drifts from the intent, the code is what is wrong. Implementation detail lives in per-feature working files, brief.aide, plan.aide and todo.aide, which are deleted after QA passes."
    ]
   },
   {
    "k": "h2",
    "id": "is-spec-driven-development-just-waterfall",
    "c": [
     "Is spec-driven development just waterfall?"
    ]
   },
   {
    "k": "p",
    "c": [
     "Some practitioners describe spec-driven development as waterfall revisited, and a Hacker News thread frames it the same way. The objection is the familiar one against waterfall: specify first, build second. A Scrum.org post replies that spec-driven development is not waterfall unless you use it that way, so the criticism targets a practice, not a necessity."
    ]
   },
   {
    "k": "p",
    "c": [
     "Intent-driven engineering answers part of it. The spec is short, and when the intent changes the spec changes and the code follows; the plan, brief and todo files belong to one feature and are discarded after QA. It does not answer all of it. The pipeline is still staged, with spec, plan, build, QA and fix in order, and a spec comes before code. Research and synthesize are skipped when a feature does not need them; the spec stage is not. Whether this feels less like waterfall in practice is unmeasured. ",
     {
      "m": "[NEEDS COLLECTION: any study or user report comparing the two.]"
     }
    ]
   },
   {
    "k": "h2",
    "id": "does-spec-driven-development-produce-too-much-markdown",
    "c": [
     "Does spec-driven development produce too much markdown?"
    ]
   },
   {
    "k": "p",
    "c": [
     "Böckeler reported that the spec-driven tools she tried produced too much markdown to review, gave a false sense of control, and were overkill for small tasks. That is a fair criticism from someone who used the tools, and it is a review cost, not a style complaint."
    ]
   },
   {
    "k": "p",
    "c": [
     "Intent-driven engineering limits the size of what stays. The brevity contract caps the intent paragraph at one hundred words and targets about 150 lines per spec file, and agents read the nearest spec and its ancestors rather than everything. It does not remove the cost. A feature still produces working files while it runs, and a person still has to judge whether the spec is right: a passing ",
     {
      "a": "https://aidemd.dev/docs/methodology/automated-qa/",
      "t": "QA check"
     },
     " shows the code matches the spec as written, not that the spec is correct. No review-load measurement was found for either approach. ",
     {
      "m": "[NEEDS COLLECTION: review time per feature under each approach.]"
     }
    ]
   },
   {
    "k": "h2",
    "id": "how-to-choose-between-spec-driven-and-intent-driven-development",
    "c": [
     "How to choose between spec-driven and intent-driven development"
    ]
   },
   {
    "k": "p",
    "c": [
     "The two overlap more than the names suggest: both make a written artifact the starting point and both ask a person to write and judge it. Choose on what you need around that artifact."
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      "If you want a specific tool's flow, such as an IDE with requirements, design and tasks or a CLI toolkit, compare the tools on the ",
      {
       "a": "https://aidemd.dev/learn/spec-kit-alternatives/",
       "t": "spec-kit alternatives page"
      },
      "."
     ],
     [
      "If you want one short spec per module, checked against its ancestors and verified by a separate QA stage, intent-driven development is built for that."
     ],
     [
      "If you work in Claude Code, the intent-driven AIDE pipeline agents install into the project's .claude/agents/aide/ folder; for other environments the support is unknown. ",
      {
       "m": "[VERIFY: supported clients.]"
      }
     ],
     [
      "The ",
      {
       "a": "https://aidemd.dev/docs/methodology/",
       "t": "methodology docs"
      },
      " cover the format and the pipeline in full."
     ]
    ]
   },
   {
    "k": "table",
    "id": "table-spec-driven-development-and-intent-drive",
    "caption": [
     "Spec-driven development and intent-driven development compared on seven dimensions"
    ],
    "head": [
     [
      "Dimension"
     ],
     [
      "Spec-driven development"
     ],
     [
      "Intent-driven development (AIDE)"
     ]
    ],
    "rows": [
     [
      [
       "Role of the spec"
      ],
      [
       "The specification is the primary artifact the agent builds from. How long it is kept depends on the level: spec-first, spec-anchored or spec-as-source. ",
       {
        "m": "[VERIFY: level definitions]"
       }
      ],
      [
       "The intent spec is the contract and the code is its current expression; when code drifts from the intent, the code is wrong."
      ]
     ],
     [
      [
       "What the spec says"
      ],
      [
       "Varies by tool; Kiro uses requirements, design and tasks."
      ],
      [
       "What a module is for, plus desired and undesired outcomes. Type shapes and exact strings go in a separate brief that is deleted after QA."
      ]
     ],
     [
      [
       "Keeping spec and code in step"
      ],
      [
       "unknown"
      ],
      [
       "An aligner agent checks each spec against its ancestors; a QA agent checks code against outcomes and writes a todo list of the drift it finds."
      ]
     ],
     [
      [
       "Review load"
      ],
      [
       "Böckeler reported that the tools she tried produced too much markdown to review."
      ],
      [
       "Size caps on the spec and per-feature files deleted after QA limit what stays; no review-load measurement was found. ",
       {
        "m": "[NEEDS COLLECTION]"
       }
      ]
     ],
     [
      [
       "Fit for small tasks"
      ],
      [
       "Böckeler found the tools she tried overkill for small tasks."
      ],
      [
       "unknown. The pipeline has several stages; research and synthesize are skipped when a feature does not need them."
      ]
     ],
     [
      [
       "What both still cost"
      ],
      [
       "A person writes and judges the spec; Böckeler reported a false sense of control."
      ],
      [
       "A person writes and judges the intent spec. The QA stage exists because agent output drifts from the spec, so a pass shows the code matches the spec as written, not that the spec is right."
      ]
     ],
     [
      [
       "Independent evidence"
      ],
      [
       "Listed as a technique on the Thoughtworks Technology Radar; a Gartner note is cited. ",
       {
        "m": "[VERIFY: exact Gartner document and date]"
       },
       " No verified study of defect outcomes was found."
      ],
      [
       "None found. ",
       {
        "m": "[NEEDS COLLECTION]"
       }
      ]
     ]
    ]
   },
   {
    "k": "h2",
    "id": "related",
    "c": [
     "Related"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "a": "https://aidemd.dev/learn/intent-driven-engineering/",
       "t": "Intent-driven engineering, defined"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/learn/spec-kit-alternatives/",
       "t": "Spec-kit alternatives compared"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/docs/methodology/",
       "t": "The intent-driven methodology docs"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "spec-kit-alternatives",
  "crumb": "spec-kit alternatives",
  "href": "https://aidemd.dev/learn/spec-kit-alternatives/",
  "title": "Spec-kit alternatives: nine spec-driven development tools compared",
  "excerpt": "The main spec-kit alternatives are OpenSpec, BMAD-METHOD, superpowers, Kiro, Tessl, Agent OS and Task Master, plus intent-driven AIDE (aidemd) for teams that want the spec kept as short .aide files beside the code.",
  "blocks": [
   {
    "k": "h1",
    "c": [
     "Spec-kit alternatives: nine spec-driven development tools compared"
    ]
   },
   {
    "k": "p",
    "c": [
     "The main spec-kit alternatives are OpenSpec, BMAD-METHOD, superpowers, Kiro, Tessl, Agent OS and Task Master, plus intent-driven AIDE (aidemd) for teams that want the spec kept as short .aide files beside the code. The table compares all nine on what each is, its licence and its GitHub stars as of 2026-11-25, and marks any fact the research does not establish as unknown."
    ]
   },
   {
    "k": "meta",
    "date": "2026-11-27",
    "by": "Lowmeadow LLC"
   },
   {
    "k": "h2",
    "id": "spec-kit-vs-openspec-the-comparison-searchers-run-first",
    "c": [
     "Spec-kit vs OpenSpec: the comparison searchers run first"
    ]
   },
   {
    "k": "p",
    "c": [
     "Spec-kit and OpenSpec are the two tools searchers weigh against each other most often. Spec-kit is GitHub's command-line toolkit for spec-driven development; GitHub publishes its own concept page, a launch post on the GitHub blog and a Microsoft Learn training module, and Thoughtworks lists it in its Technology Radar. OpenSpec, from the Fission-AI organisation, is described in its Hacker News listing as a lightweight and configurable AI spec framework."
    ]
   },
   {
    "k": "p",
    "c": [
     "On GitHub, spec-kit had 151,401 stars and OpenSpec 75,742 as of 2026-11-25, and both repositories were pushed to that day. Google autocomplete shows spec-kit searched against OpenSpec, superpowers, Kiro and Claude Code. Neither figure says which tool fits a given team better. This page does not compare their day-to-day workflows; each project's own README is the place for that."
    ]
   },
   {
    "k": "h2",
    "id": "how-to-read-the-stars-last-push-and-unknown-cells",
    "c": [
     "How to read the stars, last push and unknown cells"
    ]
   },
   {
    "k": "p",
    "c": [
     "Every number in the table is a GitHub figure entered by hand from the GitHub REST API on 2026-11-25, never refreshed automatically. Stars are an adoption proxy with distortions: they reflect distribution and hype cycles rather than usage, and counts grow fast, so treat them as a snapshot. Superpowers has the most stars of the nine, but it is a skills and workflow framework rather than a pure spec-driven tool, so the comparison is not like for like."
    ]
   },
   {
    "k": "p",
    "c": [
     "Last push shows recent activity and nothing more. A quiet repository is not an abandoned one, and this page makes no claim either way about Task Master or Agent OS. A cell reading unknown means the research behind this page does not establish that fact, so it is left unfilled rather than guessed. Kiro and Tessl show unknown for stars and last push for that reason."
    ]
   },
   {
    "k": "h2",
    "id": "who-spec-kit-openspec-bmad-method-and-superpowers-fit",
    "c": [
     "Who spec-kit, OpenSpec, BMAD-METHOD and superpowers fit"
    ]
   },
   {
    "k": "p",
    "c": [
     "Each take uses the terms that tool's own project or users use, drawn from the research. Where the research is silent, the take ships as a marker rather than a guess."
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      "Spec-kit: teams that want GitHub's own toolkit, with an official concept page, a launch post and a Microsoft Learn module to start from. Birgitta Böckeler's comparison treats it as the command-line toolkit of the three she examined."
     ],
     [
      "OpenSpec: people who want a lightweight, configurable spec framework, which is how its Hacker News listing describes it."
     ],
     [
      "BMAD-METHOD: ",
      {
       "m": "[NEEDS COLLECTION]"
      },
      " how its own users describe the people it suits. The research records its GitHub activity but not its workflow."
     ],
     [
      "Superpowers: people who want a skills and workflow framework rather than a pure spec-driven tool, which is what the research calls it."
     ]
    ]
   },
   {
    "k": "h2",
    "id": "who-kiro-tessl-agent-os-task-master-and-intent-driven-aide-fit",
    "c": [
     "Who Kiro, Tessl, Agent OS, Task Master and intent-driven AIDE fit"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      "Kiro: people who want an AWS-built, VS Code-based IDE with a requirements, design and tasks flow."
     ],
     [
      "Tessl: people drawn to spec-as-source, the level Böckeler found only Tessl aiming at. Its framework was in private beta when she compared it, so its current availability is ",
      {
       "m": "[VERIFY]"
      },
      "."
     ],
     [
      "Agent OS: ",
      {
       "m": "[NEEDS COLLECTION]"
      },
      " how its own users describe the people it suits. A claim that it was downsized is unverified community commentary, so this page does not repeat it."
     ],
     [
      "Task Master: ",
      {
       "m": "[NEEDS COLLECTION]"
      },
      " how its own users describe the people it suits. The research records only its repository and its last push."
     ],
     [
      "Intent-driven AIDE (aidemd): teams that want the spec kept as short ",
      {
       "a": "https://aidemd.dev/docs/methodology/aide-spec/",
       "t": ".aide intent files"
      },
      " beside the code under an MIT licence, as described in ",
      {
       "a": "https://aidemd.dev/learn/spec-driven-vs-intent-driven-development/",
       "t": "spec-driven vs intent-driven development"
      },
      " and ",
      {
       "a": "https://aidemd.dev/learn/intent-driven-engineering/",
       "t": "what intent-driven engineering is"
      },
      ". It is one option here, not the only right answer, and it is a different project from the Agent-Informed Development Engineering methodology of a similar name."
     ]
    ]
   },
   {
    "k": "table",
    "id": "table-spec-kit-alternatives-compared-on-what-e",
    "caption": [
     "Spec-kit alternatives compared on what each tool is, its licence, whether it aims at spec-as-source, GitHub stars and last push. Stars and last push as of 2026-11-25; unknown means the research does not establish it."
    ],
    "head": [
     [
      "Tool"
     ],
     [
      "What it is"
     ],
     [
      "Aims at spec-as-source"
     ],
     [
      "License"
     ],
     [
      "GitHub stars"
     ],
     [
      "Last push"
     ]
    ],
    "rows": [
     [
      [
       "spec-kit"
      ],
      [
       "GitHub's command-line toolkit for spec-driven development"
      ],
      [
       "No, per Böckeler's comparison"
      ],
      [
       "unknown"
      ],
      [
       "151,401 (as of 2026-11-25)"
      ],
      [
       "2026-11-25 (as of 2026-11-25)"
      ]
     ],
     [
      [
       "OpenSpec"
      ],
      [
       "Spec framework described as lightweight and configurable"
      ],
      [
       "unknown"
      ],
      [
       "unknown"
      ],
      [
       "75,742 (as of 2026-11-25)"
      ],
      [
       "2026-11-25 (as of 2026-11-25)"
      ]
     ],
     [
      [
       "BMAD-METHOD"
      ],
      [
       "A project in the bmad-code-org GitHub organisation; other facts unknown"
      ],
      [
       "unknown"
      ],
      [
       "unknown"
      ],
      [
       "55,759 (as of 2026-11-25)"
      ],
      [
       "2026-11-25 (as of 2026-11-25)"
      ]
     ],
     [
      [
       "superpowers"
      ],
      [
       "A skills and workflow framework rather than a pure spec-driven tool"
      ],
      [
       "unknown"
      ],
      [
       "unknown"
      ],
      [
       "326,728 (as of 2026-11-25)"
      ],
      [
       "2026-11-24 (as of 2026-11-25)"
      ]
     ],
     [
      [
       "Kiro"
      ],
      [
       "AWS-built, VS Code-based IDE with a requirements, design and tasks flow"
      ],
      [
       "No, per Böckeler's comparison"
      ],
      [
       "unknown"
      ],
      [
       "unknown"
      ],
      [
       "unknown"
      ]
     ],
     [
      [
       "Tessl"
      ],
      [
       "Tessl Framework, in private beta at the time of Böckeler's comparison"
      ],
      [
       "Yes, the only one of the three she compared that aims at it"
      ],
      [
       "unknown"
      ],
      [
       "unknown"
      ],
      [
       "unknown"
      ]
     ],
     [
      [
       "Agent OS"
      ],
      [
       "A project in the buildermethods GitHub organisation; other facts unknown"
      ],
      [
       "unknown"
      ],
      [
       "unknown"
      ],
      [
       "5,640 (as of 2026-11-25)"
      ],
      [
       "2026-10-07 (as of 2026-11-25)"
      ]
     ],
     [
      [
       "Task Master"
      ],
      [
       "The claude-task-master repository by eyaltoledano; other facts unknown"
      ],
      [
       "unknown"
      ],
      [
       "unknown"
      ],
      [
       "28,550 (as of 2026-11-25)"
      ],
      [
       "2026-04-28 (as of 2026-11-25)"
      ]
     ],
     [
      [
       "AIDE (intent-driven, aidemd)"
      ],
      [
       "Intent-driven .aide spec files with an MCP server"
      ],
      [
       "unknown"
      ],
      [
       "MIT"
      ],
      [
       "4 (as of 2026-11-25)"
      ],
      [
       "2026-11-26 (as of 2026-11-26)"
      ]
     ]
    ]
   },
   {
    "k": "h2",
    "id": "related",
    "c": [
     "Related"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "a": "https://aidemd.dev/learn/spec-driven-vs-intent-driven-development/",
       "t": "Spec-driven vs intent-driven development"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/learn/intent-driven-engineering/",
       "t": "What is intent-driven engineering?"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "claude-code-subagents-pipeline",
  "crumb": "Claude Code subagents pipeline",
  "href": "https://aidemd.dev/learn/claude-code-subagents-pipeline/",
  "title": "Claude Code subagents pipeline: from spec to QA",
  "excerpt": "A Claude Code subagents pipeline is a chain of separate agents, each started with fresh context to do one stage of the work and to hand its result to the next through files rather than chat memory.",
  "blocks": [
   {
    "k": "h1",
    "c": [
     "Claude Code subagents pipeline: from spec to QA"
    ]
   },
   {
    "k": "p",
    "c": [
     "A Claude Code subagents pipeline is a chain of separate agents, each started with fresh context to do one stage of the work and to hand its result to the next through files rather than chat memory. In intent-driven AIDE the stages are spec, research, synthesize, plan, build, QA and fix. This page walks each stage, the agent behind it and what it hands on."
    ]
   },
   {
    "k": "meta",
    "date": "2026-11-27",
    "by": "Lowmeadow LLC"
   },
   {
    "k": "h2",
    "id": "how-a-claude-code-subagents-pipeline-runs",
    "c": [
     "How a Claude Code subagents pipeline runs"
    ]
   },
   {
    "k": "p",
    "c": [
     "You start it by typing /aide in Claude Code. That command is a router: it opens the observer session, then hands your request to the aide skill, which drives the stages. They run in a fixed order: spec, research, synthesize, plan, build, QA and fix. Each stage is a separate subagent that starts with fresh context, so no stage inherits the chat of the one before it. The ",
     {
      "a": "https://aidemd.dev/docs/commands/",
      "t": "commands docs"
     },
     " list every stage command."
    ]
   },
   {
    "k": "p",
    "c": [
     "What passes between stages is files. The spec writer leaves a .aide intent spec, the strategist a brief.aide, the architect a plan.aide and the QA agent a todo.aide; the research stage leaves notes in the brain. The next agent reads those files instead of a conversation, so the state of the work lives in files you can open and read."
    ]
   },
   {
    "k": "p",
    "c": [
     "Two stages are optional. Research and synthesize are skipped by default and run only when a feature needs them, as the two sections on those stages explain."
    ]
   },
   {
    "k": "h2",
    "id": "spec-aide-spec-writer-writes-the-intent",
    "c": [
     "Spec: aide-spec-writer writes the intent"
    ]
   },
   {
    "k": "p",
    "c": [
     "The first stage is /aide:spec, run by the aide-spec-writer agent in a fresh context. The orchestrator interviews you and passes what it learned to the agent in a prompt, because the agent does not talk to you itself. The agent then writes the frontmatter of a .aide intent spec: the scope, a one-sentence description, an intent paragraph of at most 100 words, and three to six desired and three to six undesired outcomes, each of them falsifiable."
    ]
   },
   {
    "k": "p",
    "c": [
     "It hands on that .aide file and two yes-or-no signals: whether research is needed, and whether strategy is needed. Research is for a domain nobody on the team knows yet. Strategy is for a feature that is itself a pipeline, with several modules handing off in a fixed order. When both answers are no, the pipeline goes straight to plan."
    ]
   },
   {
    "k": "h2",
    "id": "research-aide-domain-expert-fills-the-brain",
    "c": [
     "Research: aide-domain-expert fills the brain"
    ]
   },
   {
    "k": "p",
    "c": [
     "Research is optional. /aide:research runs only when the module needs domain knowledge the team does not have, and it stops at once when the brain already covers the topic. The aide-domain-expert agent starts fresh, gathers sources, then saves its findings to the brain filed by domain, such as research/local-seo/, and not by project, so other projects can reuse them. Each saved note carries sources with ratings and dates, attributed data points, patterns seen across sources and how any conflict between them was settled."
    ]
   },
   {
    "k": "p",
    "c": [
     "It hands on those brain notes. The strategist or the architect reads them instead of asking you again. With no external brain configured, the agent writes a research.aide file beside the spec, which the command doc treats as a weaker fallback."
    ]
   },
   {
    "k": "h2",
    "id": "synthesize-aide-strategist-writes-the-hand-offs",
    "c": [
     "Synthesize: aide-strategist writes the hand-offs"
    ]
   },
   {
    "k": "p",
    "c": [
     "Synthesize is also optional. It applies only when the feature is a pipeline: several modules, each doing one thing in a fixed order, handing off through calls, events, a clock or state changes. /aide:synthesize starts the aide-strategist agent in a fresh session. It reads the spec's frontmatter, the pipeline flow the orchestrator captured from you and any research in the brain. It then fills the five body sections of the .aide spec: Context, Strategy, Good examples, Bad examples and References. A partial body is forbidden, so it fills all five or escalates."
    ]
   },
   {
    "k": "p",
    "c": [
     "It also writes a sibling brief.aide that records what the spec cannot hold: type shapes, exact strings, contracts between modules and open questions. A self-contained module skips this stage and goes straight to plan."
    ]
   },
   {
    "k": "h2",
    "id": "plan-aide-architect-writes-the-recipe",
    "c": [
     "Plan: aide-architect writes the recipe"
    ]
   },
   {
    "k": "p",
    "c": [
     "/aide:plan runs the aide-architect agent in a fresh context. It reads the spec, the brief.aide when synthesize produced one, the coding playbook from the brain and the code already in the module. It then writes plan.aide: a Project Structure tree of every file that will exist, checkboxed steps in cooking order, and the Decisions behind them. Each step lists the playbook entries the builder must read first. The architect writes no code, and when the spec is ambiguous it stops and escalates instead of inventing an answer."
    ]
   },
   {
    "k": "p",
    "c": [
     "Then the pipeline pauses. The plan and any brief start as proposed, and nothing is built until you approve them. If you ask for changes, the architect revises the plan, and a revised plan returns to proposed for another approval."
    ]
   },
   {
    "k": "h2",
    "id": "build-aide-implementor-runs-the-steps",
    "c": [
     "Build: aide-implementor runs the steps"
    ]
   },
   {
    "k": "p",
    "c": [
     "/aide:build starts only when the plan reads approved; the agent checks that itself and stops when it does not. The orchestrator sends one fresh aide-implementor per numbered step, and the lettered sub-steps of one number, such as 3a to 3c, share one agent. Each implementor loads the playbook entries on its step's Read line, writes the code and the tests, ticks the step's checkbox in plan.aide, then runs the tests and the type checker."
    ]
   },
   {
    "k": "p",
    "c": [
     "The orchestrator confirms the box is ticked and that every Read entry was reported as loaded before it moves on. A step that is ambiguous goes back to the architect and is never guessed. What the build hands on is the code, its tests and a plan with its boxes ticked."
    ]
   },
   {
    "k": "h2",
    "id": "qa-aide-qa-checks-the-outcomes",
    "c": [
     "QA: aide-qa checks the outcomes"
    ]
   },
   {
    "k": "p",
    "c": [
     "/aide:qa runs the aide-qa agent, in a fresh context, against the spec's outcomes. It asks two questions: does the output meet every desired outcome, and does it trip any undesired one. It also looks for hidden failures, such as output that passes its tests but breaks the intent, or code that drifted from brief.aide. It reads brief.aide and never changes it."
    ]
   },
   {
    "k": "p",
    "c": [
     "The result is a todo.aide beside the spec. Each issue has a checkbox, a file and line, a one-line description, the outcome it breaks and a misalignment tag such as plan-gap or implementation-drift; a retro section records which stage lost the intent. The agent does not propose fixes. When it finds no issues, the pipeline skips the fix stage and goes to completion."
    ]
   },
   {
    "k": "h2",
    "id": "fix-aide-implementor-takes-one-item",
    "c": [
     "Fix: aide-implementor takes one item"
    ]
   },
   {
    "k": "p",
    "c": [
     "The fix loop is autonomous. The orchestrator reads todo.aide, approves the list itself and routes each item by its misalignment tag. An implementation-drift or test-gap item goes straight to a fresh aide-implementor in fix mode. A plan-gap or strategy-gap item goes to aide-architect first, to amend the plan. It interrupts you only for a decision, such as a change to what an outcome promises."
    ]
   },
   {
    "k": "p",
    "c": [
     "/aide:fix takes exactly one unchecked item per session, checks that nothing else regressed, ticks the box, commits the fix on its own and ends. The next item gets a new session. After each fix aide-qa re-validates the module, and the loop repeats until todo.aide is clear. A defect the feature did not cause is not fixed in the loop: it stays unchecked with a one-line note and is offered to you as a task at the end."
    ]
   },
   {
    "k": "h2",
    "id": "ai-coding-agent-orchestration-how-aide-coordinates-the-agents",
    "c": [
     "AI coding agent orchestration: how /aide coordinates the agents"
    ]
   },
   {
    "k": "p",
    "c": [
     "In AI coding agent orchestration, one coordinator decides which agent works next. Here that coordinator is the /aide orchestrator, and it is a dispatcher only: it never writes files or code. Every stage goes to a named agent through Claude Code's Agent tool, and because each agent starts fresh, the delegation prompt carries the context while the files carry the rest. Between stages the orchestrator checks statuses, pauses for your approval of the plan and routes fix items by their tags. The ",
     {
      "a": "https://aidemd.dev/docs/agents/",
      "t": "agents docs"
     },
     " describe each agent. The orchestrator does not skip a stage on a hunch: research and synthesize are skipped only when the spec writer's signals and your confirmation say so. Questions about the code go to aide-explorer, a read-only agent. After QA passes, aide-maintainer removes the per-module brief.aide, plan.aide and todo.aide; the project's .aide/session.aide, which records where the pipeline stopped, is never deleted."
    ]
   },
   {
    "k": "h2",
    "id": "hooks-and-the-observer-show-which-stage-a-session-is-in",
    "c": [
     "Hooks and the observer show which stage a session is in"
    ]
   },
   {
    "k": "p",
    "c": [
     "Claude Code runs hooks itself at fixed moments in a session, and intent-driven AIDE listens to five of them through one command, aidemd-mcp hook. Each call records whether the session is working, waiting on the user or ended. A hook prints nothing, never blocks the agent and never fails it. The ",
     {
      "a": "https://aidemd.dev/docs/hooks/",
      "t": "Hooks docs"
     },
     " list the five events."
    ]
   },
   {
    "k": "p",
    "c": [
     "Hooks report presence only. What a session is doing comes from the agent's own reports, which name its pipeline and phase. ",
     {
      "a": "https://aidemd.dev/observer/",
      "t": "The observer"
     },
     " shows that on its pipeline rail, so you can see which stage a session is in. It is a local, read-only web view on 127.0.0.1 behind an access token, one per user, covering every project. It allows one open session per project: a second /aide start is halted until the first ends. A session quiet for 15 minutes shows as maybe stuck."
    ]
   },
   {
    "k": "p",
    "c": [
     "Hooks work with Claude Code only. There are no desktop notifications, no telemetry and no account."
    ]
   },
   {
    "k": "h2",
    "id": "run-the-pipeline-on-your-own-project",
    "c": [
     "Run the pipeline on your own project"
    ]
   },
   {
    "k": "p",
    "c": [
     "Install intent-driven AIDE from the root of your project, then start Claude Code in that folder."
    ]
   },
   {
    "k": "code",
    "lang": "bash",
    "text": "npx -y @aidemd-mcp/server@latest init"
   },
   {
    "k": "p",
    "c": [
     "Then type /aide followed by what you want built. The orchestrator opens the observer session and starts the observer. It stops when another session of the project is open or the observer cannot start, and otherwise runs the stages above. The install wires the hooks too, with no extra configuration. When a stage needs a decision from you, the orchestrator asks, and the plan always waits for your approval. Everything stays on your machine: the observer is local, with no telemetry and no account. Intent-driven AIDE is MIT-licensed and open source, and the observer runs on Windows, macOS and Linux. The ",
     {
      "a": "https://aidemd.dev/learn/mcp-server-for-development-workflow/",
      "t": "MCP server guide"
     },
     " covers the install in full."
    ]
   },
   {
    "k": "h2",
    "id": "related",
    "c": [
     "Related"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "a": "https://aidemd.dev/observer/",
       "t": "The observer"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/docs/hooks/",
       "t": "Hooks reference"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/learn/mcp-server-for-development-workflow/",
       "t": "MCP server for development workflow"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/learn/intent-driven-engineering/",
       "t": "Intent-driven engineering"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "mcp-server-for-development-workflow",
  "crumb": "MCP server for development workflow",
  "href": "https://aidemd.dev/learn/mcp-server-for-development-workflow/",
  "title": "MCP server for development workflow: install and first run",
  "excerpt": "@aidemd-mcp/server is the MCP server for aidemd, the intent-driven engineering method.",
  "blocks": [
   {
    "k": "h1",
    "c": [
     "MCP server for development workflow: install and first run"
    ]
   },
   {
    "k": "p",
    "c": [
     "@aidemd-mcp/server is the MCP server for aidemd, the intent-driven engineering method. An MCP server gives an AI coding agent tools it can call; this one lets agents find and read a project's .aide intent specs, check their layout and install aidemd's files, so each session works from the same specs."
    ]
   },
   {
    "k": "meta",
    "date": "2026-11-27",
    "by": "Lowmeadow LLC"
   },
   {
    "k": "h2",
    "id": "install-the-mcp-server-for-your-development-workflow",
    "c": [
     "Install the MCP server for your development workflow"
    ]
   },
   {
    "k": "p",
    "c": [
     "Run one command from the root of the project you want to set up. It fetches the latest @aidemd-mcp/server release with npx and runs its init step in the folder you run it from."
    ]
   },
   {
    "k": "code",
    "lang": "bash",
    "text": "npx -y @aidemd-mcp/server@latest init"
   },
   {
    "k": "p",
    "c": [
     "The init step installs the server globally with npm i -g @aidemd-mcp/server and writes the project's .mcp.json entry as the global aidemd-mcp command, so later sessions start the server without npx. The @latest tag resolves to the newest published release each time you run it."
    ]
   },
   {
    "k": "p",
    "c": [
     "To wire it by hand instead, run npm i -g @aidemd-mcp/server, then claude mcp add aide -- aidemd-mcp. The server runs under the name aide, so agents call its tools as mcp__aide__ followed by the tool name. Start a new session afterwards so the client loads the entry. ",
     {
      "m": "[VERIFY]"
     }
    ]
   },
   {
    "k": "h2",
    "id": "what-the-mcp-server-install-sets-up-in-your-project",
    "c": [
     "What the MCP server install sets up in your project"
    ]
   },
   {
    "k": "p",
    "c": [
     "The documentation for the aide_init tool lists what an install writes, one category at a time, in this order:"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      "the methodology docs, under .aide/docs"
     ],
     [
      "the tool and hook reference, under .aide/reference"
     ],
     [
      "slash commands, agents and skills"
     ],
     [
      "the MCP entry in the project's config"
     ],
     [
      "a brain config, created only when none exists"
     ],
     [
      "IDE support"
     ],
     [
      "Claude Code hooks"
     ],
     [
      "a README badge"
     ]
    ]
   },
   {
    "k": "p",
    "c": [
     "A category with only new files is written without asking. A category that would overwrite a file waits for your yes, and an existing brain config or session record is never replaced. Framework, MCP merge, brain folder and IDE choice are always asked. This list comes from the aide_init tool docs; whether the init command writes exactly the same set is ",
     {
      "m": "[VERIFY]"
     },
     "."
    ]
   },
   {
    "k": "h2",
    "id": "first-run-what-happens-when-you-type-aide",
    "c": [
     "First run: what happens when you type /aide"
    ]
   },
   {
    "k": "p",
    "c": [
     "In a session in the project, type /aide. The command is a router: it invokes the observer skill first, then the orchestrator skill. The orchestrator boots before it reads your request:"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      "It calls aide_info, the boot-time report."
     ],
     [
      "If the brain is not wired, it stops and hands off to /aide:brain config."
     ],
     [
      "If the server or the project's files are behind, it asks whether to upgrade."
     ],
     [
      "It reads the methodology docs, runs aide_discover and reads .aide/session.aide."
     ],
     [
      "It lists the project's open kanban tasks, and says so if the board is unreachable."
     ]
    ]
   },
   {
    "k": "p",
    "c": [
     "Only then does it act on your request, and it only dispatches: it delegates the work to subagents. What follows boot is the spec-to-QA pipeline, covered on the ",
     {
      "a": "https://aidemd.dev/learn/claude-code-subagents-pipeline/",
      "t": "Claude Code subagents pipeline"
     },
     " page."
    ]
   },
   {
    "k": "h2",
    "id": "the-tools-this-mcp-server-exposes",
    "c": [
     "The tools this MCP server exposes"
    ]
   },
   {
    "k": "p",
    "c": [
     "The @aidemd-mcp/server package runs as an MCP server named aide, and agents call each tool as mcp__aide__ followed by its name. It exposes fourteen tools, listed here as the tools reference lists them:"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      "aide_info: boot-time report"
     ],
     [
      "aide_discover: maps where specs live"
     ],
     [
      "aide_read: reads one .aide file"
     ],
     [
      "aide_inspect: a code symbol's documentation and signature"
     ],
     [
      "aide_validate: health check of the spec layout"
     ],
     [
      "aide_scaffold: creates a blank working file"
     ],
     [
      "aide_frontmatter: reads or moves alignment and status"
     ],
     [
      "aide_cleanup: removes a closed module's plan files"
     ],
     [
      "aide_brain: reads the brain config"
     ],
     [
      "aide_init: installs into a project"
     ],
     [
      "aide_upgrade: applies confirmed upgrades"
     ],
     [
      "aide_observer_start: starts the observer"
     ],
     [
      "aide_observer_event: reports one action"
     ],
     [
      "aide_observer_end_session: ends another open session"
     ]
    ]
   },
   {
    "k": "p",
    "c": [
     "Each tool has its own page covering when to call it, what it takes and what it returns, in the ",
     {
      "a": "https://aidemd.dev/docs/tools/",
      "t": "tools reference"
     },
     "."
    ]
   },
   {
    "k": "h2",
    "id": "which-mcp-clients-the-server-supports",
    "c": [
     "Which MCP clients the server supports"
    ]
   },
   {
    "k": "p",
    "c": [
     "The install step takes a framework option with four values: claude, cursor, windsurf and copilot. It overrides detection of which one a project uses. For VS Code, the install returns a command for the agent to run. The manual route above uses claude mcp add, a Claude Code command."
    ]
   },
   {
    "k": "p",
    "c": [
     "The hooks that feed the observer are Claude Code only, and the install wires them with no extra configuration. Whether Cursor, Windsurf and Copilot run the server and its commands to the same extent as Claude Code is ",
     {
      "m": "[VERIFY]"
     },
     ". Until the docs settle it, this page names no other client as supported."
    ]
   },
   {
    "k": "p",
    "c": [
     "The package is open source under the MIT license. It runs locally, needs no account, sends no telemetry, and runs on Windows, macOS and Linux."
    ]
   },
   {
    "k": "h2",
    "id": "related",
    "c": [
     "Related"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "a": "https://aidemd.dev/learn/claude-code-subagents-pipeline/",
       "t": "Claude Code subagents pipeline"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/docs/",
       "t": "aidemd docs"
      }
     ]
    ]
   }
  ]
 },
 {
  "slug": "open-source-agentic-sdlc-framework",
  "crumb": "open source agentic SDLC framework",
  "href": "https://aidemd.dev/learn/open-source-agentic-sdlc-framework/",
  "title": "An open source agentic SDLC framework: intent-driven AIDE",
  "excerpt": "AIDE (intent-driven, aidemd) is an open source agentic SDLC framework: it runs the software lifecycle as a pipeline of specialised AI agents in Claude Code, each working from a written intent spec instead of a chat prompt.",
  "blocks": [
   {
    "k": "h1",
    "c": [
     "An open source agentic SDLC framework: intent-driven AIDE"
    ]
   },
   {
    "k": "p",
    "c": [
     "AIDE (intent-driven, aidemd) is an open source agentic SDLC framework: it runs the software lifecycle as a pipeline of specialised AI agents in Claude Code, each working from a written intent spec instead of a chat prompt. The agents hand work to each other through files, and a person approves the plan before any code is built. The code is MIT licensed and runs locally."
    ]
   },
   {
    "k": "meta",
    "date": "2026-11-27",
    "by": "Lowmeadow LLC"
   },
   {
    "k": "h2",
    "id": "pipeline-stages-mapped-to-sdlc-phases",
    "c": [
     "Pipeline stages mapped to SDLC phases"
    ]
   },
   {
    "k": "p",
    "c": [
     "The pipeline has seven stages: spec, research, synthesize, plan, build, QA and fix. Research and synthesize are skipped when a feature does not need them. Read against the classic lifecycle, the stages cover five phases."
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      "Requirements: spec (aide-spec-writer) writes the intent spec, a contract of intent plus desired and undesired outcomes. Research (aide-domain-expert) adds domain knowledge when it is missing."
     ],
     [
      "Design: synthesize (aide-strategist) writes how the modules interact. Plan (aide-architect) writes plan.aide, with folder structure and ordered steps, then waits for approval."
     ],
     [
      "Implementation: build (aide-implementor) executes the approved plan, checking off each step."
     ],
     [
      "Testing: build writes tests for the outcomes. QA (aide-qa) compares real output with them and records the gaps in todo.aide."
     ],
     [
      "Maintenance: fix works one todo.aide item per session. Align rechecks specs after outcomes change, and refactor audits working code against the coding playbook."
     ]
    ]
   },
   {
    "k": "p",
    "c": [
     "Deployment, release and operations have no stage, so the pipeline does not claim them."
    ]
   },
   {
    "k": "h2",
    "id": "why-intent-specs-keep-agents-aligned",
    "c": [
     "Why intent specs keep agents aligned"
    ]
   },
   {
    "k": "p",
    "c": [
     "In intent-driven AIDE, every stage works from the same written contract, the intent spec, rather than from a chat history. Each agent starts in a fresh context and receives its input through files: the spec, plan.aide, todo.aide and brain notes. Nothing a previous agent said has to survive."
    ]
   },
   {
    "k": "p",
    "c": [
     "The spec's desired and undesired outcomes are the standard downstream. The plan traces each step to the spec, build writes tests for the outcomes, and QA checks the result against them, flagging output that is technically valid but violates intent."
    ]
   },
   {
    "k": "p",
    "c": [
     "Alignment holds through later changes too. Specs form a tree in which each child narrows its parent's intent. When outcomes change, the aligner compares every child against its ancestors and reports contradictions, and an edited spec returns to unreviewed until it is checked again. ",
     {
      "a": "https://aidemd.dev/docs/methodology/cascading-alignment/",
      "t": "Cascading alignment"
     },
     " describes the protocol in full."
    ]
   },
   {
    "k": "h2",
    "id": "what-open-source-means-for-this-framework",
    "c": [
     "What open source means for this framework"
    ]
   },
   {
    "k": "p",
    "c": [
     "AIDE (intent-driven, aidemd) is open source under the MIT license. The code is at ",
     {
      "a": "https://github.com/aidemd-mcp/server",
      "t": "github.com/aidemd-mcp/server"
     },
     " and the package is ",
     {
      "a": "https://www.npmjs.com/package/@aidemd-mcp/server",
      "t": "@aidemd-mcp/server on npm"
     },
     ". The license, the code and the package are public, so anyone can read what runs on their machine. The commands and agents install into a project's Claude Code folders. AIDE (intent-driven) runs locally on Windows, macOS and Linux, needs no account and sends no telemetry."
    ]
   },
   {
    "k": "p",
    "c": [
     "The optional observer follows the same local rule: it is read-only and listens on 127.0.0.1 behind a token, and one observer per user covers every project. Hooks that report session state work with Claude Code only. Installing or upgrading the package wires them without extra configuration, and there are no desktop notifications."
    ]
   },
   {
    "k": "p",
    "c": [
     "Beyond these facts, this page states nothing about community size, adoption, a hosted service or governance."
    ]
   },
   {
    "k": "h2",
    "id": "agentic-sdlc-has-no-settled-definition",
    "c": [
     "Agentic SDLC has no settled definition"
    ]
   },
   {
    "k": "p",
    "c": [
     "Sonar, Jellyfish, Red Hat, Cognizant and Forrester each define agentic SDLC differently. The common thread is AI agents working across lifecycle stages, with people approving at checkpoints."
    ]
   },
   {
    "k": "p",
    "c": [
     "That reading is the one used on this page. In intent-driven AIDE the agents work across the stages above, and the user approves the plan before build starts. Other readings stress other things, so compare how each framework maps its stages to the phases you care about. Whether a framework is open source is a separate question from whether its agents cover the lifecycle, so judge each on its own terms."
    ]
   },
   {
    "k": "p",
    "c": [
     "AIDE (aidemd) is one open source option among others. Searches for the phrase also return an agentic-sdlc package on PyPI and the AIWG sdlc-complete framework ",
     {
      "m": "[VERIFY]"
     },
     "."
    ]
   },
   {
    "k": "h2",
    "id": "glossary-agentic-sdlc",
    "c": [
     "Glossary: agentic SDLC"
    ]
   },
   {
    "k": "gloss",
    "items": [
     {
      "id": "agentic-sdlc",
      "term": "Agentic SDLC",
      "c": [
       "A software development lifecycle in which AI agents do the work of its stages, from requirements to maintenance, with people approving at checkpoints. The phrase has no single standard definition."
      ]
     },
     {
      "id": "open-source-agentic-sdlc-framework",
      "term": "Open source agentic SDLC framework",
      "c": [
       "A freely licensed set of commands, agents and conventions that runs those stages. Intent-driven AIDE (aidemd) is one, under the MIT license. The license decides who may read, change and share the code."
      ]
     },
     {
      "id": "intent-spec",
      "term": "Intent spec",
      "c": [
       "A short .aide file holding a module's intent and its desired and undesired outcomes, which every later stage works from. ",
       {
        "a": "https://aidemd.dev/docs/methodology/aide-spec/",
        "t": "Read the intent spec doc"
       },
       "."
      ]
     },
     {
      "id": "cascading-alignment",
      "term": "Cascading alignment",
      "c": [
       "The check that each child spec's outcomes stay consistent with its ancestors' outcomes, so intent does not drift as specs multiply. ",
       {
        "a": "https://aidemd.dev/docs/methodology/cascading-alignment/",
        "t": "Read the cascading alignment doc"
       },
       "."
      ]
     }
    ]
   },
   {
    "k": "h2",
    "id": "frequently-asked-questions",
    "c": [
     "Frequently asked questions"
    ]
   },
   {
    "k": "h3",
    "id": "what-is-an-open-source-agentic-sdlc-framework",
    "c": [
     "What is an open source agentic SDLC framework?"
    ]
   },
   {
    "k": "p",
    "c": [
     "An open source agentic SDLC framework is a freely licensed set of tools that runs software lifecycle stages with AI agents, from requirements through maintenance. AIDE (intent-driven, aidemd) is one: its agents work from written intent specs, under the MIT license."
    ]
   },
   {
    "k": "h3",
    "id": "is-intent-driven-aide-open-source-and-under-what-license",
    "c": [
     "Is intent-driven AIDE open source, and under what license?"
    ]
   },
   {
    "k": "p",
    "c": [
     "Yes. AIDE (intent-driven, aidemd) is open source under the MIT license, with its code on GitHub at aidemd-mcp/server and its package on npm as @aidemd-mcp/server."
    ]
   },
   {
    "k": "h3",
    "id": "does-intent-driven-aide-need-an-account-or-send-telemetry",
    "c": [
     "Does intent-driven AIDE need an account or send telemetry?"
    ]
   },
   {
    "k": "p",
    "c": [
     "No. AIDE (intent-driven, aidemd) needs no account and sends no telemetry. It runs locally on Windows, macOS and Linux."
    ]
   },
   {
    "k": "h3",
    "id": "which-sdlc-phases-does-the-intent-driven-aide-pipeline-cover",
    "c": [
     "Which SDLC phases does the intent-driven AIDE pipeline cover?"
    ]
   },
   {
    "k": "p",
    "c": [
     "The aidemd pipeline covers requirements, design, implementation, testing and maintenance. Spec and research cover requirements, synthesize and plan cover design, build covers implementation, build and QA cover testing, and fix, align and refactor cover maintenance. Deployment and operations have no stage."
    ]
   },
   {
    "k": "h3",
    "id": "how-do-intent-specs-keep-agents-aligned",
    "c": [
     "How do intent specs keep agents aligned?"
    ]
   },
   {
    "k": "p",
    "c": [
     "In intent-driven AIDE, an intent spec records a module's intent and its desired and undesired outcomes, and every stage works from it. The plan traces each step to the spec, QA checks the code against the outcomes, and the aligner rechecks child specs against their ancestors when outcomes change."
    ]
   },
   {
    "k": "h3",
    "id": "is-intent-driven-aide-the-only-open-source-agentic-sdlc-framework",
    "c": [
     "Is intent-driven AIDE the only open source agentic SDLC framework?"
    ]
   },
   {
    "k": "p",
    "c": [
     "No. Agentic SDLC has no single standard definition, and other open source projects use the phrase. AIDE (intent-driven, aidemd) is one option among them."
    ]
   },
   {
    "k": "h2",
    "id": "related",
    "c": [
     "Related"
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "a": "https://aidemd.dev/learn/intent-driven-engineering/",
       "t": "Intent-driven engineering: the definition"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/learn/claude-code-subagents-pipeline/",
       "t": "The Claude Code subagents pipeline, stage by stage"
      }
     ],
     [
      {
       "a": "https://aidemd.dev/docs/",
       "t": "The aidemd documentation"
      }
     ]
    ]
   }
  ]
 }
];

Object.assign(window, { LEARN_INDEX, LEARN_PAGES });
