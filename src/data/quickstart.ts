/**
 * Three quickstart steps rendered as TermStep cards in the Quickstart section.
 * Flow: init scaffolds artifacts → the first /aide wires the brain (its boot runs the
 * hidden aide-brain skill in config mode, then asks for a restart) → /aide runs the full pipeline.
 * Since AIDE 0.25, /aide is the only command; there is no /aide:brain config.
 */
export const QUICKSTART_STEPS: readonly { n: number; cmd: string; note: string }[] = [
  { n: 1, cmd: 'npx @aidemd-mcp/aidemd-mcp@latest init', note: 'scaffolds .aide/ and .claude/ artifacts' },
  { n: 2, cmd: '/aide', note: 'first run wires your shared knowledge base, then restart' },
  { n: 3, cmd: '/aide', note: 'interview → spec → research → plan → build → qa' },
] as const;
