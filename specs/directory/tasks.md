# Tasks: Random Puzzle Generator

**Feature**: Random Puzzle Generator  
**Created**: 2026-06-09

---

## Phase 1: Core Data Structures

### Task 1.1: Define Suspect and Puzzle Classes

- [ ] Create Suspect class with id, name, persona, statement
- [ ] Create Statement class with text and logic expression
- [ ] Create Puzzle class with difficulty, suspects[], solution
- [ ] Implement serialization methods
- [ ] Unit tests (100% coverage)

**Estimated Time**: 3 hours

---

### Task 1.2: Create Utility Functions

- [ ] Implement persona validation
- [ ] Create statement parser
- [ ] Add ID generation utilities
- [ ] Unit tests

**Estimated Time**: 2 hours

---

## Phase 2: Statement Generation

### Task 2.1: Identity and Negation Statements

- [ ] Implement "X is a Truth-teller" statements
- [ ] Implement "X is not a Liar" statements
- [ ] Add randomization
- [ ] Unit tests

**Estimated Time**: 3 hours

---

### Task 2.2: Compound and Complex Statements

- [ ] Implement AND/OR operators (Medium+)
- [ ] Add self-referential statements (Hard)
- [ ] Create statement templates
- [ ] Add duplicate prevention
- [ ] Unit tests

**Estimated Time**: 4 hours

---

## Phase 3: Logic Solver

### Task 3.1: Statement Evaluator

- [ ] Evaluate identity statements
- [ ] Evaluate negation statements
- [ ] Evaluate compound statements
- [ ] Unit tests with known examples

**Estimated Time**: 4 hours

---

### Task 3.2: Brute-Force Solver

- [ ] Iterate through all 2^n assignments
- [ ] Count valid solutions
- [ ] Add early termination optimization
- [ ] Performance benchmarking
- [ ] Integration tests

**Estimated Time**: 4 hours

---

## Phase 4: Generation Pipeline

### Task 4.1: Generation Loop

- [ ] Create main generation function
- [ ] Implement retry logic (max 3 attempts)
- [ ] Add fallback to safe puzzle
- [ ] Track metrics (attempts, time, failures)
- [ ] Unit tests

**Estimated Time**: 3 hours

---

### Task 4.2: Public API and Configuration

- [ ] Expose generatePuzzle(difficulty) API
- [ ] Create DifficultyConfig class
- [ ] Configure Easy/Medium/Hard parameters
- [ ] Add seed support for determinism
- [ ] Unit tests

**Estimated Time**: 2 hours

---

## Phase 5: UI Integration

### Task 5.1: Menu and Difficulty Selection

- [ ] Add "New Random Game" button to main menu
- [ ] Create difficulty selection UI component
- [ ] Connect button to puzzle generation
- [ ] Test button/menu interactions

**Estimated Time**: 2.5 hours

---

### Task 5.2: Puzzle Display Integration

- [ ] Verify existing display logic works with generated puzzles
- [ ] Test with variable suspect counts
- [ ] Test consistency checker
- [ ] Test hint system with generated puzzles
- [ ] End-to-end manual testing

**Estimated Time**: 3 hours

---

## Phase 6: Testing & QA

### Task 6.1: Unit and Integration Tests

- [ ] Achieve 90%+ code coverage
- [ ] Unit tests for all components
- [ ] Integration tests for full pipeline
- [ ] Coverage report generation

**Estimated Time**: 6 hours

---

### Task 6.2: Performance and Stress Testing

- [ ] Generate 1000 puzzles per difficulty
- [ ] Verify 100% uniqueness rate
- [ ] Profile generation time
- [ ] Benchmark: target 95% < 500ms
- [ ] Document results

**Estimated Time**: 4 hours

---

### Task 6.3: Cross-Browser and Mobile Testing

- [ ] Test on Chrome, Firefox, Safari
- [ ] Mobile responsiveness testing
- [ ] Large puzzle rendering (6+ suspects)
- [ ] Browser compatibility report

**Estimated Time**: 3 hours

---

## Total Effort Estimate

| Phase     | Hours           | Days          |
| --------- | --------------- | ------------- |
| Phase 1   | 5               | 1             |
| Phase 2   | 7               | 1             |
| Phase 3   | 8               | 1             |
| Phase 4   | 5               | 1             |
| Phase 5   | 5.5             | 1             |
| Phase 6   | 13              | 2             |
| **Total** | **~43.5 hours** | **~6-7 days** |

---

## Definition of Done

- [ ] All subtasks completed
- [ ] Unit and integration tests passing
- [ ] Code reviewed and approved
- [ ] Documentation updated
- [ ] No new technical debt
