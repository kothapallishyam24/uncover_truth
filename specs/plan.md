# Implementation Plan: Random Puzzle Generator

**Feature**: [spec.md](spec.md)

**Created**: 2026-06-09

**Owner**: Development Team

**Estimated Duration**: 3-4 weeks

---

## Approach Overview

Build a modular puzzle generation engine that creates logically consistent puzzles by combining statement generation with a brute-force solver to validate uniqueness. The system will be integrated into the existing UI Layer without disrupting manual puzzle support.

---

## Architecture

### Components

- **PuzzleGenerator**: Main orchestrator that drives the generation loop and difficulty configuration.
- **StatementGenerator**: Creates logical statements based on suspect personas and difficulty level.
- **LogicSolver**: Brute-force validator that checks all possible persona assignments to ensure exactly one solution.
- **DifficultyConfig**: Encapsulates difficulty parameters (suspect count, statement complexity).

### Data Model

```javascript
class Suspect {
  id: string;
  name: string;
  persona: 'truth-teller' | 'liar';  // Hidden from player
  statement: Statement;
}

class Statement {
  text: string;
  logicExpression: LogicExpression;
}

class Puzzle {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  suspects: Suspect[];
  solution: Map<string, 'truth-teller' | 'liar'>;
}

class DifficultyConfig {
  difficulty: 'easy' | 'medium' | 'hard';
  suspectCountMin: number;
  suspectCountMax: number;
  allowCompound: boolean;
  allowSelfReference: boolean;
}
```

---

## Implementation Phases

### Phase 1: Core Data Structures (Duration: 3-4 days)

**Goal**: Establish foundational classes and interfaces for puzzle representation.

**Tasks**:
- [ ] Define `Suspect`, `Statement`, and `Puzzle` classes with serialization methods
- [ ] Define `DifficultyConfig` for difficulty-level parameters
- [ ] Implement statement parser that converts text to evaluable logic expressions
- [ ] Create utility functions for persona validation

**Deliverable**: Foundational classes ready for use by other components

**Validation**: Unit tests for class instantiation and serialization

---

### Phase 2: Statement Generation Engine (Duration: 4-5 days)

**Goal**: Create a flexible statement generator that respects difficulty levels.

**Tasks**:
- [ ] Implement identity statement generation ("X is a Truth-teller")
- [ ] Implement negation statement generation ("X is not a Liar")
- [ ] Implement compound statement generation with AND/OR operators (Medium+)
- [ ] Implement self-referential statement support (Hard)
- [ ] Create random selection logic for statement types based on difficulty
- [ ] Add duplicate-prevention logic to avoid redundant statements

**Deliverable**: StatementGenerator class with difficulty-aware statement creation

**Validation**: Manual review of 100 generated statements across all difficulties; unit tests for logical correctness

---

### Phase 3: Logic Solver (Duration: 3-4 days)

**Goal**: Build a brute-force solver to validate puzzle uniqueness.

**Tasks**:
- [ ] Implement statement evaluator (given a persona assignment, evaluate all statements)
- [ ] Implement exhaustive solver (iterate through all $2^n$ possible assignments)
- [ ] Implement solution counter (track number of valid solutions)
- [ ] Optimize for common cases (early termination if multiple solutions found)
- [ ] Add solver performance profiling

**Deliverable**: LogicSolver class with validation and debugging capabilities

**Validation**: Test against known unique and ambiguous puzzles; benchmark performance for n=6, 8, 10 suspects

---

### Phase 4: PuzzleGenerator Integration (Duration: 3-4 days)

**Goal**: Orchestrate all components into a complete generation pipeline.

**Tasks**:
- [ ] Implement main generation loop (try → validate → accept/retry)
- [ ] Implement retry logic with fallback to pre-defined puzzles after 3 failures
- [ ] Integrate DifficultyConfig for all three difficulty levels
- [ ] Add generation statistics tracking (attempts, failures, avg generation time)
- [ ] Expose `generatePuzzle(difficulty: string): Puzzle` public API
- [ ] Add seed support for deterministic generation

**Deliverable**: PuzzleGenerator class with end-to-end generation pipeline

**Validation**: Generate 100 puzzles per difficulty; verify all have exactly one solution

---

### Phase 5: UI Integration (Duration: 2-3 days)

**Goal**: Hook the generator into the existing game UI.

**Tasks**:
- [ ] Add "New Random Game" button to main menu
- [ ] Create difficulty selection UI (Easy/Medium/Hard)
- [ ] Integrate generated puzzle data into existing puzzle display logic
- [ ] Ensure timer, score, and hint managers work with generated puzzles
- [ ] Test end-to-end flow from menu to gameplay

**Deliverable**: Fully integrated random game mode

**Validation**: Manual testing across all difficulty levels and UI states

---

### Phase 6: Testing & Quality Assurance (Duration: 4-5 days)

**Goal**: Comprehensive testing and performance validation.

**Tasks**:
- [ ] Unit tests for all core components (90%+ coverage target)
- [ ] Integration tests for multi-component workflows
- [ ] Stress test: Generate 1000 puzzles per difficulty, verify 100% uniqueness
- [ ] Performance profiling: Verify 95% of generations complete in < 500ms
- [ ] Cross-browser testing (Chrome, Firefox, Safari)
- [ ] Mobile responsiveness testing for large puzzles (6+ suspects)

**Deliverable**: Test report with coverage metrics and performance results

---

## Dependencies

- Existing UI Layer must remain compatible
- Existing Level Manager must support both manual and generated puzzles

---

## Risks & Mitigation

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|-----------|
| Solver too slow for large puzzles (n>8) | Medium | High | Early termination optimization; fallback to pre-defined puzzles |
| Generated puzzles feel repetitive | Medium | Medium | Diversify statement templates; add meta-level logic variations |
| Memory leaks from solver iterations | Low | High | Careful cleanup of iteration variables; profiling with DevTools |
| Integration breaking existing gameplay | Low | High | Comprehensive integration tests; feature flag for rollback |

---

## Success Criteria

- [ ] All 6 phases completed on schedule
- [ ] All acceptance criteria from specification met
- [ ] Test coverage > 85%
- [ ] 95% of puzzle generations complete in < 500ms
- [ ] 100% of generated puzzles have exactly one solution
- [ ] Code review approved
- [ ] Documentation complete
