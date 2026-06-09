# Tasks: Random Puzzle Generator

## Feature Overview
The Random Puzzle Generator dynamically creates logic puzzles with unique solutions, varying in difficulty from Easy to Hard.

## Phase 1: Core Engine Development

### Task 1.1: Implement `Suspect` Data Structure
- [ ] Create `Suspect` class with `id` and `name` attributes
- [ ] Add `persona` assignment property (Truth-teller/Liar)
- [ ] Implement `statement` object storage
- [ ] Add serialization/deserialization methods
- [ ] Create unit tests for instantiation and serialization

**Success Criteria**:
- `Suspect` instances can be created and serialized to JSON
- All properties are correctly stored and retrieved
- Unit test coverage 100%

**Estimated Time**: 2 hours

---

### Task 1.2: Implement `Puzzle` Container
- [ ] Create `Puzzle` class with `difficulty` level storage
- [ ] Implement `suspects[]` list management
- [ ] Add `solution` (persona map) storage
- [ ] Implement getter for solution validation
- [ ] Create unit tests for container operations

**Success Criteria**:
- `Puzzle` instances manage suspect lists correctly
- Solution map is properly indexed by suspect ID
- All tests pass

**Estimated Time**: 2 hours

---

### Task 1.3: Create `StatementGenerator` Foundation
- [ ] Implement identity statements: "X is a Truth-teller"
- [ ] Implement negation statements: "X is not a Liar"
- [ ] Create statement template system
- [ ] Implement basic randomization for statement selection
- [ ] Unit tests for statement generation

**Success Criteria**:
- Generates valid identity statements
- Generates valid negation statements
- All statements reference valid suspects
- Unit test coverage 100%

**Estimated Time**: 3 hours

---

## Phase 2: Generation & Validation Logic

### Task 2.1: Implement Difficulty-Based Suspect Count Logic
- [ ] Create difficulty configuration object
- [ ] Easy: 2-3 suspects
- [ ] Medium: 4-5 suspects
- [ ] Hard: 6+ suspects
- [ ] Add random count selection within ranges
- [ ] Unit tests for each difficulty tier

**Success Criteria**:
- Each difficulty generates correct suspect counts
- Randomization produces variety within ranges
- All tests pass

**Estimated Time**: 2 hours

---

### Task 2.2: Implement Random Persona Assignment Engine
- [ ] Create persona assignment function
- [ ] Ensure truly random distribution
- [ ] Add validation that at least one truth-teller exists
- [ ] Add validation that at least one liar exists
- [ ] Unit tests for assignment correctness

**Success Criteria**:
- Personas are truly randomly distributed
- Valid puzzle configurations guaranteed
- Tests verify distribution fairness

**Estimated Time**: 2 hours

---

### Task 2.3: Implement Brute-Force Logic Solver
- [ ] Create statement evaluator function
  - [ ] Evaluate identity statements against persona assignment
  - [ ] Evaluate negation statements
  - [ ] Evaluate compound AND/OR statements
- [ ] Implement exhaustive solver (all $2^n$ assignments)
- [ ] Implement solution counter
- [ ] Add early termination (stop if 2+ solutions found)
- [ ] Comprehensive unit tests with known puzzles

**Success Criteria**:
- Correctly evaluates all statement types
- Identifies exactly 1 solution for valid puzzles
- Identifies multiple solutions for ambiguous puzzles
- Benchmark: n=6 solves in < 100ms

**Estimated Time**: 4 hours

---

### Task 2.4: Implement Generation Loop
- [ ] Create main generation loop
- [ ] Generate candidate puzzle (statement + persona assignment)
- [ ] Run solver on candidate
- [ ] Accept if solutions == 1
- [ ] Reject and retry if not
- [ ] Implement fallback to safe puzzle after 3 failures
- [ ] Track generation metrics

**Success Criteria**:
- Successfully generates puzzles with exactly one solution
- Fallback triggers after 3 consecutive failures
- Metrics show generation time per attempt

**Estimated Time**: 3 hours

---

## Phase 3: Integration & UI

### Task 3.1: Expose `generatePuzzle(difficulty)` API
- [ ] Create public API function
- [ ] Accept 'easy', 'medium', 'hard' parameters
- [ ] Return complete `Puzzle` object
- [ ] Add error handling for invalid inputs
- [ ] Unit tests for API contract

**Success Criteria**:
- API accepts valid difficulty levels
- Returns properly formatted Puzzle objects
- Handles edge cases gracefully

**Estimated Time**: 1.5 hours

---

### Task 3.2: Hook Generator into "New Random Game" Menu Option
- [ ] Locate main menu UI code
- [ ] Add "New Random Game" button to menu
- [ ] Create difficulty selection screen/modal
- [ ] Connect button to puzzle generation
- [ ] Pass generated puzzle to game initialization

**Success Criteria**:
- Button appears on main menu
- Difficulty selection screen displays
- Clicking button generates puzzle and starts game

**Estimated Time**: 2.5 hours

---

### Task 3.3: Integrate Generated Puzzle Data with Existing UI Layer
- [ ] Verify existing puzzle display logic accepts generated puzzles
- [ ] Test suspect rendering with variable counts
- [ ] Test statement rendering with variable complexity
- [ ] Test consistency checker with generated puzzles
- [ ] Manual end-to-end testing

**Success Criteria**:
- UI correctly displays all generated puzzles
- Consistency checker works with generated data
- No visual or logical glitches

**Estimated Time**: 2 hours

---

### Task 3.4: Ensure Timer and Score Managers Handle Random Puzzles
- [ ] Test timer initialization with generated puzzles
- [ ] Test score calculation for random mode
- [ ] Test hint system with generated puzzles
- [ ] Verify statistics tracking includes random games
- [ ] Integration tests

**Success Criteria**:
- All game features work identically for random and manual puzzles
- Statistics correctly track random game performance
- No integration conflicts

**Estimated Time**: 2 hours

---

## Phase 4: Testing & Quality Assurance

### Task 4.1: Unit Test Coverage (90%+ target)
- [ ] Unit tests for `StatementGenerator` (100% coverage)
- [ ] Unit tests for `LogicSolver` (100% coverage)
- [ ] Unit tests for data structures (100% coverage)
- [ ] Unit tests for `PuzzleGenerator` main loop (90%+ coverage)
- [ ] Run coverage report

**Success Criteria**:
- Coverage report shows > 90% overall
- All critical paths tested
- Edge cases covered

**Estimated Time**: 6 hours

---

### Task 4.2: Stress Test - 1000 Puzzles Per Difficulty
- [ ] Generate 1000 Easy puzzles
- [ ] Generate 1000 Medium puzzles
- [ ] Generate 1000 Hard puzzles
- [ ] Verify 100% have exactly one solution
- [ ] Record generation times

**Success Criteria**:
- 100% of puzzles have unique solution
- Results documented in test report
- Any anomalies investigated

**Estimated Time**: 4 hours (automated test)

---

### Task 4.3: Performance Profiling
- [ ] Measure generation time for each difficulty
- [ ] Verify 95% complete in < 500ms
- [ ] Profile solver performance
- [ ] Identify bottlenecks
- [ ] Optimize if needed

**Success Criteria**:
- 95% of generations < 500ms
- Performance report generated
- Any slow cases documented

**Estimated Time**: 3 hours

---

### Task 4.4: Cross-Browser & Mobile Testing
- [ ] Test on Chrome (latest)
- [ ] Test on Firefox (latest)
- [ ] Test on Safari (latest)
- [ ] Test mobile responsiveness
- [ ] Verify large puzzles (6+ suspects) render correctly
- [ ] Document any browser-specific issues

**Success Criteria**:
- All browsers pass functionality tests
- Mobile layout responsive
- No visual glitches
- Test report filed

**Estimated Time**: 3 hours

---

## Definition of Done

A task is complete when:

- [ ] All subtasks checked off
- [ ] Unit tests written and passing
- [ ] Code peer-reviewed and approved
- [ ] Success criteria met
- [ ] No new technical debt introduced
- [ ] Documentation updated (if applicable)

---

## Timeline Summary

| Phase | Duration | Status |
|-------|----------|--------|
| Phase 1: Core Engine | 7 hours | Not Started |
| Phase 2: Validation | 11 hours | Not Started |
| Phase 3: Integration | 7 hours | Not Started |
| Phase 4: Testing | 16 hours | Not Started |
| **Total** | **~41 hours (~6-7 days)** | Not Started |
