# Repository rules

This repository adapts Matt Pocock's promoted skill set for project-based learning in Work Buddy.

## Skill buckets

- `skills/engineering/` — promoted engineering skills adapted for student mode;
- `skills/productivity/` — promoted general workflow skills adapted for student mode;
- `skills/creative/` — promoted student-mode, playtest, and showcase skills;

Every promoted skill must:

1. have `SKILL.md` and `agents/openai.yaml`;
2. appear in `.claude-plugin/plugin.json`;
3. be reachable from `ask-matt` when it represents a distinct next action;
4. enter `/student-creative-mode` when `.studio/PROJECT.md` exists;
5. preserve its upstream engineering contract unless an adaptation explicitly changes only learner interaction.

Run `npm test` after changing any promoted skill. The deterministic tests enforce inventory, routing, state shape, metadata, first-visit guidance, and the core `implement`, TDD, review, and `grill-with-docs` contracts. They do not replace host-level model evaluation.

## Student interaction boundary

The learner owns creative choices with visible consequences. The agent owns routine technical choices. A trusted adult owns credentials, payment, private data, public publishing, and permissions. Put shared behaviour in `student-creative-mode`; do not duplicate its full rules across every skill.

Keep `ask-matt` evidence-based: inspect the artifact before claiming progress, recommend one next action, and name the smallest human blocker only when escalation rules are met.

## Attribution

Retain the MIT License and attribution to the upstream source. Do not imply that this import contains upstream Git history or that Matt Pocock authored the student-specific adaptations.
