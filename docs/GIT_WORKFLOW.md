# Git Workflow Recommendations

## Branching

- `main` for stable reviewed code
- `develop` for team integration
- `feature/<area-name>` for each attaché task
- `fix/<issue-name>` for bug fixes

## Suggested task split

- `feature/backend-sales-api`
- `feature/frontend-sales-entry`
- `feature/reporting-dashboard`
- `feature/returns-flow`
- `feature/audit-logging`

## Pull request rules

- Keep PRs focused on one feature area.
- Require at least one teammate review before merging.
- Use descriptive commit messages such as `feat(sales): add sale checkout endpoint`.
- Update docs whenever models, endpoints, or setup instructions change.

