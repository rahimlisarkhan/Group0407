---
name: commit
description: Stage the current task's changes, write a conventional commit message and push to the current branch. Use only when the user explicitly asks to commit and push.
---

# Skill: commit

Create a proper conventional commit and push to remote.

## Usage

```
/commit
```

No arguments needed — reads current git state automatically.

## What to do

### Step 1 — Understand changes

Run in parallel:

```bash
git status
git diff --staged
git diff
git log --oneline -5
```

### Step 2 — Stage relevant files

Stage only files related to the current task. Avoid staging:

- `.env` files or any file with secrets
- Unrelated changes left over from other work
- Auto-generated files unless they were deliberately changed

```bash
git add <specific files>
# Never: git add -A or git add . without reviewing first
```

### Step 3 — Build the commit message

**Format:** `<type>(<optional scope>): <short description in English>`

| Type       | When to use                                             |
| ---------- | ------------------------------------------------------- |
| `feat`     | New feature or endpoint                                 |
| `fix`      | Bug fix                                                 |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `chore`    | Build process, dependencies, config, migrations         |
| `docs`     | Documentation only changes                              |
| `test`     | Adding or updating tests                                |
| `perf`     | Performance improvement                                 |

**Rules:**

- Description: imperative mood, lowercase, no period — e.g. `add available-times endpoint`
- 72 chars max for the subject line
- If more context is needed, add a blank line then a body paragraph
- English only

**Examples:**

```
feat(appointment): add split payment support for COMPLETED status
fix(cron): prevent duplicate reminder notifications via notificationSent flag
refactor(updater): extract incomeTransaction into separate private method
chore: add AppointmentDocuments entity and migration
```

### Step 4 — Commit

```bash
git commit -m "$(cat <<'EOF'
type(scope): description

Optional body if needed.

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
EOF
)"
```

### Step 5 — Push

```bash
git push origin <current-branch>
```

Show the pushed branch name and commit hash to confirm success.

## Rules

- Never use `--no-verify` — if a hook fails, fix the underlying issue
- Never amend published commits — create a new commit instead
- Never force push unless the user explicitly requests it
- If working tree is clean (nothing staged), say so and stop
- If there are untracked files that look relevant, ask before staging
