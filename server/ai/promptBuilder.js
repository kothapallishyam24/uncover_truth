function formatAssignments(puzzle, assignments) {
  return puzzle.suspects
    .map((suspect) => {
      const role = assignments[suspect.id];
      return `${suspect.name}: ${role || "unassigned"}`;
    })
    .join("\n");
}

function buildPuzzleContext(puzzle, assignments) {
  const suspectNames = new Map(puzzle.suspects.map((suspect) => [suspect.id, suspect.name]));
  const statements = puzzle.statements
    .map((statement, index) => {
      const speaker = suspectNames.get(statement.speaker) || statement.speaker;
      return `${index + 1}. ${speaker}: "${statement.text}"`;
    })
    .join("\n");
  const constraint = puzzle.constraints?.truthCount
    ? `Exactly ${puzzle.constraints.truthCount} suspects are truth-tellers.`
    : "No exact truth-teller count is provided.";

  return [
    `Puzzle: ${puzzle.title}`,
    `Description: ${puzzle.desc}`,
    `Constraint: ${constraint}`,
    "Statements:",
    statements,
    "Current assignments:",
    formatAssignments(puzzle, assignments)
  ].join("\n");
}

function buildPrompt({ mode, puzzle, assignments }) {
  const task =
    mode === "explain"
      ? "Explain the next logical reasoning path for this puzzle. Keep it short and useful."
      : "Give one concise hint for the player's current state. Do not reveal a full final assignment.";

  return [
    "You are helping with a truth-teller/liar logic puzzle.",
    "Use only the puzzle facts below.",
    "Avoid mentioning hidden implementation details.",
    task,
    "",
    buildPuzzleContext(puzzle, assignments)
  ].join("\n");
}

module.exports = {
  buildPrompt
};
