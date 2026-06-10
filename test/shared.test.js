import puzzlesModule from "../shared/puzzles.js";

const { puzzles, publicPuzzle, checkPuzzle, evaluateConstraints, evaluateRule, evaluateStatement } = puzzlesModule;

describe("shared puzzle logic", () => {
  it("exposes public puzzles without solutions", () => {
    const publicLevel = publicPuzzle(puzzles[0]);

    expect(publicLevel.title).toBe("The First Suspects");
    expect(publicLevel.solution).toBeUndefined();
    expect(publicLevel.hint).toBe(puzzles[0].hint);
  });

  it("accepts the correct solution", () => {
    const result = checkPuzzle(0, { alice: "truth", bob: "liar" });

    expect(result.ok).toBe(true);
    expect(result.correct).toBe(true);
    expect(result.consistent).toBe(true);
    expect(result.explanation).toContain("Alice");
  });

  it("keeps every stored puzzle solution valid", () => {
    for (const [index, puzzle] of puzzles.entries()) {
      const result = checkPuzzle(index, puzzle.solution);

      expect(result, puzzle.title).toMatchObject({ ok: true, correct: true, consistent: true });
    }
  });

  it("rejects an incorrect solution", () => {
    const result = checkPuzzle(0, { alice: "liar", bob: "truth" });

    expect(result.ok).toBe(true);
    expect(result.correct).toBe(false);
    expect(result.consistent).toBe(false);
    expect(result.explanation).toBeNull();
  });

  it("reports missing assignments", () => {
    const result = checkPuzzle(0, { alice: "truth" });

    expect(result.ok).toBe(false);
    expect(result.error).toBe("Assign every suspect before checking.");
  });

  it("reports invalid puzzle indexes", () => {
    const result = checkPuzzle(999, {});

    expect(result.ok).toBe(false);
    expect(result.error).toBe("Puzzle not found.");
  });

  it("evaluates truth-count constraints", () => {
    const result = evaluateConstraints(puzzles[1], { carol: "truth", dave: "liar", eve: "truth" });

    expect(result).toEqual([{ type: "truthCount", expected: 2, actual: 2, consistent: true }]);
  });

  it("evaluates rules and speaker consistency", () => {
    const assignments = { alice: "truth", bob: "liar" };
    const rule = { type: "role", suspect: "bob", role: "liar" };
    const statement = { speaker: "alice", rule };

    expect(evaluateRule(rule, assignments)).toBe(true);
    expect(evaluateRule({ type: "role", suspect: "missing", role: "truth" }, assignments)).toBeNull();
    expect(evaluateRule({ type: "atLeastOne", suspects: ["alice", "bob"], role: "truth" }, assignments)).toBe(true);
    expect(evaluateRule({ type: "atLeastOne", suspects: ["bob"], role: "truth" }, assignments)).toBe(false);
    expect(evaluateRule({ type: "atLeastOne", suspects: ["alice", "missing"], role: "truth" }, assignments)).toBeNull();
    expect(evaluateRule({ type: "unknown" }, assignments)).toBeNull();
    expect(evaluateStatement(statement, assignments)).toMatchObject({ evaluated: true, consistent: true });
    expect(evaluateStatement({ speaker: "bob", rule }, assignments)).toMatchObject({
      evaluated: true,
      consistent: false,
      ruleResult: true
    });
    expect(evaluateStatement({ speaker: "alice", rule }, {})).toEqual({
      evaluated: false,
      consistent: null,
      ruleResult: null
    });
  });

  it("reports constraint failures and unconstrained puzzles", () => {
    expect(evaluateConstraints(puzzles[1], { carol: "truth", dave: "truth", eve: "truth" })).toEqual([
      { type: "truthCount", expected: 2, actual: 3, consistent: false }
    ]);
    expect(evaluateConstraints(puzzles[0], { alice: "truth", bob: "liar" })).toEqual([]);
  });
});
