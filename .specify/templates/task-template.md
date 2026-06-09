# Tasks: Random Puzzle Generator

## Feature Overview
The Random Puzzle Generator dynamically creates logic puzzles with unique solutions, varying in difficulty from Easy to Hard.

## Phase 1: Core Engine Development
- [ ] Implement `Suspect` data structure
    - [ ] `id` and `name` attributes
    - [ ] `persona` assignment (Truth-teller/Liar)
    - [ ] `statement` object storage
- [ ] Implement `Puzzle` container
    - [ ] `difficulty` level storage
    - [ ] List of suspects
    - [ ] Solution (persona map)
- [ ] Create `StatementGenerator`
    - [ ] Identity statements: "X is a Truth-teller"
    - [ ] Negation statements: "X is not a Liar"
    - [ ] Compound statements (Medium+): AND/OR logic
    - [ ] Self-referential statements (Hard)

## Phase 2: Generation & Validation Logic
- [ ] Implement difficulty-based suspect count logic
    - [ ] Easy: 2-3 suspects
    - [ ] Medium: 4-5 suspects
    - [ ] Hard: 6+ suspects
- [ ] Implement random persona assignment engine
- [ ] Implement brute-force logic solver
    - [ ] Verify if a persona assignment satisfies all statements
    - [ ] Iterate through all $2^n$ possible assignments
    - [ ] Count valid solutions
- [ ] Implement generation loop
    - [ ] Generate candidate puzzle
    - [ ] Run solver
    - [ ] Discard if solutions != 1
    - [ ] Fallback to "safe" puzzle after 3 failures

## Phase 3: Integration & UI
- [ ] Expose `generatePuzzle(difficulty)` API
- [ ] Hook generator into "New Random Game" menu option
- [ ] Integrate generated puzzle data with existing UI Layer
- [ ] Ensure timer and score managers handle random puzzles correctly

## Phase 4: Testing & Quality Assurance
- [ ] Unit test `StatementGenerator` for logical correctness
- [ ] Unit test `Solver` with known ambiguous and unique puzzles
- [ ] Perform stress test: Generate 1000 puzzles for each difficulty
    - [ ] Verify 100% uniqueness rate
    - [ ] Verify 95% generation time < 500ms
- [ ] Verify mobile responsiveness of large puzzles (6+ suspects)

## Future Considerations
- [ ] Seed-based generation for puzzle sharing
- [ ] Custom difficulty parameter support
