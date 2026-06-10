# 📜 Uncover Truth - Development Constitution

## Core Principles

### 1. **Spec-Driven Development**

- All features begin with a written specification, not code
- Specs define "what" and "why" before planning "how"
- Specifications are technology-agnostic and user-focused
- Every specification includes acceptance criteria and user scenarios

### 2. **Clear User Value**

- Every feature solves a real user problem
- Requirements are validated with acceptance scenarios
- User stories follow: "As a [user], I want [feature] so that [value]"

### 3. **Quality Over Speed**

- Specifications are reviewed for completeness before planning
- Plans are detailed and include testing phases
- Code is validated against specs, not the reverse

### 4. **Progressive Complexity**

- Features are built in phases with clear dependencies
- Earlier phases provide value; later phases add depth
- Each phase is independently testable

### 5. **Measurable Success**

- All acceptance criteria are testable
- Success is defined before implementation
- Performance targets are explicit and measurable

## Workflow

1. **Specify** → Write detailed specification with user scenarios
2. **Validate** → Review specification for completeness
3. **Plan** → Create implementation plan with phases
4. **Implement** → Build according to plan
5. **Test** → Verify against acceptance criteria

## File Structure

```
project/
├── specs/                    # All feature specifications
│   ├── 001-feature-name.md
│   └── 002-feature-name.md
├── .specify/
│   ├── memory/
│   │   └── constitution.md   # This file - development principles
│   └── templates/
│       ├── spec-template.md  # Template for new specs
│       ├── plan-template.md  # Template for implementation plans
│       └── task-template.md  # Template for task breakdowns
└── README.md
```

## Template Usage

- **spec-template.md**: Use when creating new feature specifications
- **plan-template.md**: Use when planning implementation details
- **task-template.md**: Use when breaking down work into tasks

## Success Metrics

- [ ] All features have specifications in /specs/
- [ ] All specifications follow the template structure
- [ ] All plans include testing phases
- [ ] All code changes reference their specification
