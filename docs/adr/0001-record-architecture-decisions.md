# ADR 0001: Record architecture decisions

- Status: Accepted
- Date: 2026-12-05
- Owners: Maintainers

## Context

The repository is worked on by multiple people over time. Decisions about delivery,
security, and architecture otherwise live in chat history and are lost when people change
roles.

## Decision

Record significant, hard-to-reverse decisions as Architecture Decision Records in
`docs/adr/`. Each record states the context, the decision, the consequences, and the
alternatives considered. Number records sequentially and never delete accepted records;
supersede them with a new record instead.

A decision is significant if it affects:

- Public behavior, architecture, or data handling.
- Security, privacy, or compliance posture.
- Delivery, deployment, or operational cost.
- More than one team or an external dependency.

## Consequences

- New maintainers can understand why the repository looks the way it does.
- Every significant change has a reviewable rationale.
- Small overhead for authors of significant changes.

## Alternatives considered

- Wiki or free-form documents: harder to review and version with code.
- No records: rejected; institutional knowledge would be lost.
