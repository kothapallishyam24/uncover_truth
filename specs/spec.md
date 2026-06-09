# Feature Specification: Random Puzzle Generator

**Feature Branch**: `001-random-puzzle-generator`

**Created**: 2026-06-09

**Status**: Draft

**Input**: User description: "Create a complete Spec Kit specification for the feature: 'Random Puzzle Generator'..."

## Overview

The Random Puzzle Generator is a core engine component for Uncover_Truth that dynamically creates logic puzzles of varying difficulty. These puzzles require players to identify who is telling the truth and who is lying based on a set of statements made by suspects.

## Problem Statement

Currently, puzzles are manually designed, limiting replayability and progression. To provide an engaging educational experience, the game needs a system that can generate an infinite variety of logically sound puzzles that are guaranteed to have exactly one solution.

## Goals

*   Automate puzzle creation to enhance replayability.
*   Ensure every generated puzzle is solvable and has a unique solution.
*   Support a range of difficulties to cater to different skill levels.
*   Provide a seamless user experience with near-instant puzzle generation.

## User Scenarios & Testing

### User Story 1 - Dynamic Puzzle Generation (Priority: P1)

As a player, I want to start a new game with a randomly generated puzzle so that I can experience new challenges every time I play.

**Why this priority**: Fundamental to replayability and the core value proposition of the game.

**Independent Test**: Generate a puzzle and verify it displays on the screen with valid suspect statements that can be interacted with.

**Acceptance Scenarios**:

1. **Given** I am on the main menu, **When** I click "New Random Game", **Then** a new puzzle is generated and displayed within 1 second.
2. **Given** a generated puzzle, **When** I examine the statements, **Then** all statements refer to existing suspects.

---

### User Story 2 - Difficulty Selection (Priority: P1)

As a player, I want to choose between Easy, Medium, and Hard difficulty levels so that the game matches my logic skills.

**Why this priority**: Ensures accessibility for beginners while providing depth for advanced players.

**Independent Test**: Select "Hard" and verify the puzzle has more suspects and more complex statements (e.g., compound logical operators) than an "Easy" puzzle.

**Acceptance Scenarios**:

1. **Given** the difficulty selection screen, **When** I select "Easy", **Then** the generated puzzle contains 2-3 suspects.
2. **Given** the difficulty selection screen, **When** I select "Hard", **Then** the generated puzzle contains 6 or more suspects.

---

### User Story 3 - Logical Consistency & Uniqueness (Priority: P1)

As a player, I want to know that every puzzle I play is logically consistent and has only one correct answer so that my deductions lead to a definitive conclusion.

**Why this priority**: Critical for game integrity; ambiguous puzzles lead to player frustration and distrust in the game logic.

**Independent Test**: Automated script runs 1000 generations and verifies via a brute-force solver that 100% of them have exactly one valid solution.

**Acceptance Scenarios**:

1. **Given** any generated puzzle, **When** the solver evaluates all possible truth/lie assignments, **Then** only one assignment satisfies all statements.

## Requirements

### Functional Requirements

*   **FR-001**: The system MUST generate puzzles with a variable number of suspects based on difficulty.
*   **FR-002**: Each suspect MUST be assigned a hidden persona: "Truth-teller" (always tells truth) or "Liar" (always lies).
*   **FR-003**: The system MUST generate a statement for each suspect.
*   **FR-004**: Statements MUST use logical primitives:
    *   Identity: "X is a Truth-teller / Liar"
    *   Negation: "X is not a Truth-teller"
    *   Compound (Medium/Hard): "X is a Truth-teller AND Y is a Liar"
*   **FR-005**: The system MUST validate that the puzzle has exactly one solution before outputting it.
*   **FR-006**: Difficulty parameters MUST be:
    *   **Easy**: 2-3 suspects, identity statements only.
    *   **Medium**: 4-5 suspects, includes negation and AND/OR operators.
    *   **Hard**: 6+ suspects, includes self-reference and nested logical conditions.

### Non-Functional Requirements

*   **NFR-001**: **Performance**: Puzzle generation and validation MUST complete in under 1 second.
*   **NFR-002**: **Determinism**: The generator SHOULD support seed-based generation to allow sharing specific puzzles.
*   **NFR-003**: **Client-Side Execution**: Generation MUST happen entirely in the browser (Vanilla JS).

### Key Entities

*   **Suspect**: Represents a character in the puzzle. Attributes: `id`, `name`, `persona` (Truth-teller/Liar), `statement`.
*   **Puzzle**: The container for a single challenge. Attributes: `difficulty`, `suspects[]`, `solution`.
*   **Statement**: The logical claim made by a suspect. Attributes: `text`, `logic_expression`.

## Edge Cases

- Puzzle generation failure: If the solver cannot find a puzzle with exactly one solution after 3 attempts, fallback to a pre-defined "safe" puzzle.
- Empty suspect pool: System must guarantee at least 2 suspects.
- Self-referential statements: Hard difficulty may include self-referential statements (e.g., "I am a Truth-teller"), which must be handled correctly by the solver.

## Out of Scope

- Difficulty progression based on player performance (future feature).
- Custom difficulty parameter adjustment.
- Multiplayer puzzle sharing (future feature with seed support).
