import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App, evaluateRule, evaluateStatement, formatTime } from "../client/src/main.jsx";

const levels = [
  {
    id: "first-suspects",
    title: "The First Suspects",
    desc: "Two strangers make claims about each other.",
    timeLimit: 90,
    suspects: [
      { id: "alice", name: "Alice", initials: "AL", av: "av-purple" },
      { id: "bob", name: "Bob", initials: "BO", av: "av-teal" }
    ],
    statements: [{ speaker: "alice", text: "Bob is a liar.", rule: { type: "role", suspect: "bob", role: "liar" } }],
    hint: "Start with Alice."
  },
  {
    id: "three-witnesses",
    title: "The Three Witnesses",
    desc: "Three people saw something.",
    timeLimit: 100,
    suspects: [],
    statements: []
  },
  {
    id: "courtroom",
    title: "The Courtroom",
    desc: "Four defendants.",
    timeLimit: 120,
    suspects: [],
    statements: []
  }
];

function mockFetch() {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      json: vi.fn().mockResolvedValue({ levels })
    })
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("client app", () => {
  it("renders the home screen after loading levels", async () => {
    mockFetch();

    render(<App />);

    expect(screen.getByText("Loading puzzles...")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: /uncover the/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /start playing/i })).toBeInTheDocument();
  });

  it("allows difficulty selection", async () => {
    mockFetch();
    const user = userEvent.setup();

    render(<App />);

    const medium = await screen.findByRole("button", { name: /medium/i });
    await user.click(medium);

    await waitFor(() => expect(medium).toHaveClass("active"));
  });

  it("formats time and evaluates helper logic", () => {
    const assignments = { alice: "truth", bob: "liar" };
    const rule = { type: "role", suspect: "bob", role: "liar" };

    expect(formatTime(65)).toBe("1:05");
    expect(evaluateRule(rule, assignments)).toBe(true);
    expect(evaluateStatement({ speaker: "alice", rule }, assignments)).toEqual({
      evaluated: true,
      consistent: true
    });
  });
});
