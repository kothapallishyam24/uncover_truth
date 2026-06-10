# Implementation Plan - Uncover_Truth (Truth & Lies Logic Puzzle Game)

## Architecture Overview

Uncover_Truth is a client-side logic puzzle game built using a modular, event-driven architecture with Vanilla JavaScript. The system follows a Model-View-Controller (MVC) pattern where the state (Model) is managed centrally, the DOM (View) is updated reactively, and logic (Controller) handles user interactions and game rules.

## System Components

### Game UI Layer

Responsible for rendering the game board, level selection, timer display, and feedback messages. It utilizes CSS Grid and Flexbox for a responsive layout.

- **Dynamic Level Selector:** Renders 8 progressive levels.
- **Puzzle Grid:** Displays logic statements and character interactions.
- **HUD:** Real-time updates for score, time, and hints.

### Puzzle Logic Engine

The core engine that generates and manages the logical constraints for each level.

- **Character Attribution:** Assigns "Truth Teller" or "Liar" roles.
- **Statement Generator:** Creates logically sound statements based on character roles.

### Validation Engine

The consistency checker that verifies the player's solution against the pre-determined logical truth.

- **Rule Verification:** Checks if player choices align with the "Truth Teller/Liar" constraints.
- **Level Completion Logic:** Triggers success or failure states.

### Timer Manager

Handles the countdown mechanics for each level.

- **Tick System:** Standard intervals for time decrements.
- **Bonus/Penalty Logic:** Adjusts time based on player performance or hints used.

### Score Manager

Calculates and persists session scores.

- **Multiplier Logic:** Rewards fast completion and consecutive correct answers.
- **Session Persistence:** Stores high scores in `localStorage`.

### Hint Manager

Provides logical guidance when players are stuck.

- **Progressive Reveal:** Offers increasingly detailed hints.
- **Cost Balancing:** Deducts points or time for hint usage.

### Level Manager

Orchestrates the transition between the 8 difficulty tiers.

- **Asset Loading:** Loads specific level data.
- **State Reset:** Clears previous level state to prevent memory leaks.

## Data Flow

1. **Initialization:** Level Manager loads level data on startup.
2. **Setup Phase:** Puzzle Logic Engine initializes characters and generates statements.
3. **Gameplay Loop:** User interaction triggers the Validation Engine to check the current state, which then signals the UI Layer to update.
4. **End State:** Timer Manager or Validation Engine triggers the Level Manager to transition to the next level or display the final statistics screen.

## User Interaction Flow

1. User selects a level from the level selector.
2. Game displays the logic puzzle and starts the countdown timer.
3. User analyzes statements and selects character roles (Truth Teller or Liar).
4. User clicks "Verify Solution" to check progress.
5. Success triggers level completion and progression; Failure prompts a "Try Again" state or hint suggestion.
6. Upon completion of all levels, the game displays the final Statistics Screen.

## Component Responsibilities

- **UI Layer:** DOM manipulation and visual feedback.
- **Logic Engines:** Rule enforcement and logical consistency.
- **Managers:** Lifecycle control, state management, and cross-component coordination.

## Error Handling Strategy

- **Logical Consistency:** The Validation Engine ensures no circular or unsolvable puzzles are presented.
- **Input Validation:** Prevents invalid state transitions from user interactions.
- **Robust UI:** Handles rapid-fire interactions gracefully without breaking state.

## Responsiveness Strategy

- **Mobile-First Design:** Optimized for touch targets and vertical layouts.
- **Fluid Grids:** Uses relative units (`%`, `vh`, `vw`) for all major layout components.
- **Media Queries:** Specific breakpoints for tablet and desktop-optimized viewing.

## Performance Considerations

- **DOM Efficiency:** Batching DOM updates to minimize reflows and repaints.
- **Memory Management:** Ensuring all event listeners and intervals are cleared during level transitions.
- **Resource Loading:** Using lightweight SVG and CSS for all visual assets.

## Testing Strategy

- **Unit Testing:** Testing the Puzzle Logic Engine against known truth tables.
- **Integration Testing:** Verifying the handoff between Timer, Score, and Level managers.
- **Cross-Browser QA:** Testing on modern versions of Chrome, Firefox, and Safari for consistency.

## Future Scalability Considerations

- **Level Editor:** Implementation of a tool for users to create and share their own logic puzzles.
- **Multiplayer Mode:** Real-time logical races against other players.
- **Cloud Persistence:** Moving from `localStorage` to a backend API for global leaderboards.

## Technical Risks

- **Complexity Ceiling:** High-level puzzles may reach logical complexity limits for a client-side engine.
- **Timing Drift:** Ensuring JavaScript `setInterval` consistency across different device power-saving modes.

## Deployment Strategy

- **Static Hosting:** Deployed as a static site via GitHub Pages or Netlify.
- **Continuous Integration:** Automated linting and basic testing on every push.
