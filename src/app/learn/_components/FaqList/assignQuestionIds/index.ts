interface AssignQuestionIdsInput {
  questions: string[];
  takenIds: string[];
}

/**
 * The handoff's FAQ id rule (`tools/gen_content.py` `slug` / `uid`): lower-case
 * the question, turn each run of characters outside `[a-z0-9]` into `-`, trim
 * `-` from both ends, `section` when nothing is left; then add `-2`, `-3` …
 * until the id is in neither `takenIds` nor an earlier result.
 */
export default function assignQuestionIds({
  questions,
  takenIds,
}: AssignQuestionIdsInput): string[] {
  const used = new Set(takenIds);
  return questions.map((question) => {
    const slug = question.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
    let id = slug;
    for (let n = 2; used.has(id); n++) id = `${slug}-${n}`;
    used.add(id);
    return id;
  });
}
