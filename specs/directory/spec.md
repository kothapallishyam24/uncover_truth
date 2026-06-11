# Feature Specification: Random Puzzle Generator

**Feature Branch**: `001-random-puzzle-generator`

**Created**: 2026-06-09

**Status**: Draft

---

## Overview

The Random Puzzle Generator is a core engine component for Uncover Truth that dynamically creates logic puzzles of varying difficulty. These puzzles require players to identify who is telling the truth and who is lying based on a set of statements made by suspects.

## Problem Statement

Currently, puzzles are manually designed, limiting replayability and progression. To provide an engaging educational experience, the game needs a system that can generate an infinite variety of logically sound puzzles that are guaranteed to have exactly one solution.

## Goals

- Automate puzzle creation to enhance replayability
- Ensure every generated puzzle is solvable and has a unique solution
- Support a range of difficulties to cater to different skill levels
- Provide a seamless user experience with near-instant puzzle generation

## Success Criteria

- [ ] Puzzles generated within 1 second
- [ ] 100% of puzzles have exactly one valid solution
- [ ] Support Easy (2-3 suspects), Medium (4-5), Hard (6+)
- [ ] Generation works in the browser and remains compatible with the React/Vite frontend

---

## User Scenarios

### Scenario 1: Dynamic Puzzle Generation (Priority: P1)

**As a** player  
**I want to** start a new game with a randomly generated puzzle  
**So that** I can experience new challenges every time I play

**Acceptance Criteria**:

1. **Given** I am on the main menu, **When** I click "New Random Game", **Then** a puzzle is generated and displayed within 1 second
2. **Given** a generated puzzle, **When** I examine the statements, **Then** all statements refer to valid suspects

---

### Scenario 2: Difficulty Selection (Priority: P1)

**As a** player  
**I want to** choose between Easy, Medium, and Hard difficulty levels  
**So that** the game matches my logic skills

**Acceptance Criteria**:

1. **Given** the difficulty selection screen, **When** I select "Easy", **Then** the puzzle contains 2-3 suspects
2. **Given** the difficulty selection screen, **When** I select "Hard", **Then** the puzzle contains 6+ suspects

---

### Scenario 3: Logical Consistency (Priority: P1)

**As a** player  
**I want to** know that every puzzle has only one correct answer  
**So that** my deductions lead to a definitive conclusion

**Acceptance Criteria**:

1. **Given** any generated puzzle, **When** evaluated against all possible truth/lie assignments, **Then** exactly one assignment satisfies all statements

---

## Functional Requirements

- **FR-001**: Generate puzzles with variable suspect counts based on difficulty
- **FR-002**: Assign each suspect a hidden persona (Truth-teller or Liar)
- **FR-003**: Generate statements for each suspect using logical primitives
- **FR-004**: Validate puzzles have exactly one solution before output
- **FR-005**: Support statement types: identity, negation, compound (AND/OR), self-referential

---

## Non-Functional Requirements

- **NFR-001**: Performance: Generation < 1 second
- **NFR-002**: Client-side execution: compatible with the existing React/Vite frontend
- **NFR-003**: Determinism: Support seed-based generation for puzzle sharing

---

## Out of Scope

- Difficulty progression based on player performance
- Custom difficulty parameters
- Multiplayer puzzle sharing (future)
