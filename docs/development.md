# Development workflow

The application needs only Node.js and npm. Everything about agents and terminals below is optional.

## From task to merge

1. **Define the task.** Write down the scope and acceptance criteria. Business rules in the README and `AGENTS.md` stay authoritative.
2. **Assign it.** One person or agent owns the task. Hand over only when there is a reason to, such as an independent check.
3. **Isolate it.** Create a branch from the latest `main`. Work that runs at the same time gets its own worktree and port, as below.
4. **Build it** in small commits.
5. **Verify it.** Run `npm test` and `npm run build`, then look at the affected pages at 360px and desktop width. Repeat a check only when something relevant has changed.
6. **Review it.** Open a PR with the template. A person reviews it, leaves comments on the lines concerned, and decides whether to merge.
7. **Clean up.** After the merge, stop the server and remove the worktree. Keep the branch.

## Parallel work

Each worktree has its own files, dependencies and server, so tasks cannot overwrite each other:

```sh
git fetch origin
git worktree add -b feature/my-task ../tdb-prasadam-my-task origin/main
cd ../tdb-prasadam-my-task
npm ci
npm run dev -- --port 5174 --strictPort
```

`--strictPort` stops with an error if the port is taken, so you never look at the wrong version by mistake. Before editing, confirm the folder and branch with `git status`.

When the work is merged or no longer needed, check that `git status` is clean, then run this from the main folder:

```sh
git worktree remove ../tdb-prasadam-my-task
```

Design alternatives work the same way. Each stays on its own branch until a person chooses one, and only that one is merged into the feature branch.

## Working with agents

Claude Code and Codex are the two agents used. Both read `AGENTS.md`; Claude Code reaches it through `CLAUDE.md`.

- Only one agent edits a worktree at a time. Separate tasks can run together in separate worktrees.
- Give each agent its own [cmux](https://cmux.com) workspace, so that its terminal and server stay together:

  ```sh
  cmux new-workspace --name "My task" --cwd ../tdb-prasadam-my-task
  ```

- Agents report what they changed, what they checked and what they did not check. A person approves and merges.

## Optional agent tools

These are personal installs, not project dependencies, so the repository holds no copies or settings for them.

| Tool | Useful for |
| --- | --- |
| [Impeccable](https://github.com/pbakaus/impeccable) | Visual hierarchy, typography and responsive design |
| Unslop | Finding generic design patterns and clutter |
| PinchTab | Checking pages and interactions in a real browser |
| [Ponytail](https://github.com/DietrichGebert/ponytail) | Keeping changes small, without dropping validation or accessibility |
| [Context Mode](https://github.com/mksglu/context-mode) | Working with long logs and files |
| [Claude Mem](https://github.com/thedotmack/claude-mem) | Remembering decisions between sessions |
| [I Have ADHD](https://github.com/ayghri/i-have-adhd) | Short, focused progress reports |

Install them by following each project's own instructions.
