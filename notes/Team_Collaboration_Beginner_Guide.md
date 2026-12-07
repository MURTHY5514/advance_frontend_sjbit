# 🤝 Team Collaboration Guide for Beginners
### How to work together on one project using Git & GitHub — with simple examples

> **This guide has no project code.** It only teaches **how a team works together**.
> Use it for your React / JavaScript project (or any project).

---

## 📖 What You Will Learn

1. Why teams need Git & GitHub
2. How to set up a team repo (once)
3. The daily workflow you will repeat again and again
4. How to review each other's work (Pull Requests)
5. How to fix merge conflicts without panic
6. Team rules that keep everyone happy
7. Practice exercises to try before the real project

---

## 1. Why Do We Need Git & GitHub?

### The problem

Imagine 4 friends writing one essay. Each friend edits their own copy and sends it on WhatsApp:

```
essay_final.docx
essay_final_v2.docx
essay_final_v2_REAL.docx
essay_final_v2_REAL_Rahul_edit.docx   😵
```

Whose version is correct? Who changed what? Nobody knows.

### The solution

| Tool | What it is | Simple example |
|---|---|---|
| **Git** | Software on your laptop that tracks every change | Like "version history" in Google Docs |
| **GitHub** | A website that stores your project online so the whole team can share it | Like Google Drive, but made for code |

With Git + GitHub:
- ✅ One shared project, everyone can work at the same time
- ✅ You can see **who** changed **what** and **when**
- ✅ You can go back if something breaks
- ✅ Nobody overwrites anyone's work by accident

---

## 2. Words You Must Know

| Word | Meaning | Real-life example |
|---|---|---|
| **Repository (repo)** | The project folder tracked by Git | A shared notebook with full history |
| **Clone** | Download the repo from GitHub to your laptop | Photocopying the notebook |
| **Commit** | Save a snapshot of your changes with a message | A "save point" in a video game |
| **Branch** | Your own separate copy to work in safely | Your own rough-work page |
| **Push** | Upload your commits to GitHub | Uploading your page to the shared drive |
| **Pull** | Download your teammates' latest work | Getting everyone's updates |
| **Pull Request (PR)** | A request: "Please check my work and add it to the main project" | Submitting homework to be checked |
| **Merge** | Add a branch's work into `main` | Sticking your checked page into the main notebook |
| **`main`** | The official, working version of the project | The final submitted notebook |
| **Merge conflict** | Two people changed the same line | Two people writing on the same line of one page |

---

## 3. The Big Picture

```
        main  ●─────●──────────────●────────────●────▶   (official version)
                     \            /            /
  Asha's branch       ●──●──●────●            /
                       (her commits)  PR ✅  /
  Ravi's branch                ●──●──●──────●
                                 (his commits)  PR ✅
```

**Key idea:** Everyone works on **their own branch**. When finished, they ask for a review (PR). After approval, the work joins `main`. **Nobody works directly on `main`.**

### Where your work travels

```
Your files ──git add──▶ Staging ──git commit──▶ Your laptop's repo ──git push──▶ GitHub
                                                                                   │
Your files ◀────────────────────────────────── git pull ◀──────────────────────────┘
```

---

## 4. One-Time Setup (Everyone)

### Install

| Tool | Test command |
|---|---|
| Git | `git --version` |
| Node.js (for React/JS) | `node -v` |
| VS Code | open the app |
| GitHub account | log in at github.com |

> 🪟 **Windows:** use **Git Bash** as your terminal. The commands below work in Git Bash, macOS and Linux.

### Tell Git who you are (once per laptop)

```bash
git config --global user.name "Your Full Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

Use the **same email** as your GitHub account.

### Check it worked

```bash
git config --global --list
```

---

## 5. Team Roles

| Role | Job |
|---|---|
| 👑 **Team Lead** (1 person) | Creates the repo, invites teammates, merges approved PRs, helps when someone is stuck |
| 👩‍💻 **Members** (everyone else) | Work on their own branch, open PRs, review teammates' PRs |

> 🔁 **Everyone is a reviewer.** Reviewing is not only the Lead's job.

---

## 6. Setting Up the Team Repo

### Part A — Team Lead creates the repo

1. Go to github.com → click **New repository**.
2. Give it a name, e.g. `team-practice`.
3. Tick **Add a README file**.
4. Click **Create repository**.

### Part B — Team Lead invites teammates

1. Open the repo → **Settings** → **Collaborators** → **Add people**.
2. Type each teammate's GitHub username → **Add**.
3. Each teammate receives an **email invite** → they must click **Accept invitation**.

### Part C — (Recommended) Lock the `main` branch

This stops anyone from pushing to `main` by mistake.

1. **Settings** → **Branches** (or **Rules → Rulesets**).
2. Add a rule for `main`.
3. Tick **Require a pull request before merging**.
4. Save.

### Part D — Every member clones the repo (once)

```bash
git clone https://github.com/<lead-username>/team-practice.git
cd team-practice
```

You now have the project on your laptop. 🎉

> 💡 If a project has packages (like a React project), run `npm install` after cloning. Your trainer or Lead will tell you.

---

## 7. The Daily Workflow (The Most Important Section!)

You will repeat these steps **every time** you work. Learn this and you can work in any team in the world.

```
1. Get latest  →  2. Make branch  →  3. Do your work  →  4. Commit
                                                              ↓
8. Get latest  ←  7. Merge  ←  6. Review  ←  5. Push + open PR
```

### Step 1 — Get the latest work from the team

```bash
git switch main
git pull
```

### Step 2 — Create your own branch

```bash
git switch -c feature/add-my-name
```

`-c` means "create". Your terminal now shows you are on your new branch.

### Step 3 — Do your work

Open the folder in VS Code. Make your changes. Save the file.

**Example:** open `README.md` and add a line:

```
- Asha was here 👋
```

### Step 4 — Check what changed

```bash
git status
```

Red files = changed but not saved by Git yet.

### Step 5 — Stage and commit

```bash
git add .
git commit -m "docs: add Asha's name to README"
```

- `git add .` → "put all my changes in the box"
- `git commit -m "..."` → "close the box and write a label on it"

### Step 6 — Push your branch to GitHub

```bash
git push -u origin feature/add-my-name
```

(`-u` is only needed the **first** time for a new branch. After that, just `git push`.)

### Step 7 — Open a Pull Request

Covered fully in **Section 8**.

### Step 8 — After your PR is merged, update your laptop

```bash
git switch main
git pull
```

Now you are ready for your next task. Go back to Step 2.

---

## 7.1 Naming Things Well

### Branch names

Format: `type/short-description` (lowercase, use `-` between words)

| ✅ Good | ❌ Bad |
|---|---|
| `feature/add-my-name` | `my-branch` |
| `fix/typo-in-readme` | `test123` |
| `docs/update-notes` | `Rahul's work` |

### Commit messages

Format: `type: what you did`

| Type | Use for | Example |
|---|---|---|
| `feat` | something new | `feat: add contact section` |
| `fix` | fixing a problem | `fix: correct spelling mistake` |
| `docs` | notes / README | `docs: add team names` |
| `style` | looks only | `style: improve spacing` |
| `chore` | setup / config | `chore: initial setup` |

> ❌ Bad: `update`, `changes`, `asdf`, `final`
> ✅ Good: `fix: correct spelling mistake in README`

### Commit often

Small commits are better than one giant commit. Finished one small thing? **Commit.**

---

## 8. Pull Requests (PRs) — Asking for a Review

### Opening a PR

1. After pushing, go to your repo on GitHub.
2. You will see a yellow banner → click **Compare & pull request**.
3. **Title:** write it like a commit message.
4. **Description:** write 1–2 lines about what you did and how to check it.
5. On the right, under **Reviewers**, choose a teammate.
6. Click **Create pull request**.
7. Message your team: *"PR ready for review 🙏"* and paste the link.

**Example PR description:**

```
## What I did
Added my name to the README team list.

## How to check
Open README.md and look for "Asha was here".
```

### Reviewing a teammate's PR

1. Open the PR → click the **Files changed** tab.
2. Green lines = added. Red lines = removed.
3. To comment on a line: hover and click the blue **+**.
4. When finished: click **Review changes** →
   - **Approve** ✅ (looks good)
   - **Request changes** ✋ (please fix something)
   - **Comment** 💬 (just a note)
5. Click **Submit review**.

### Reviewer checklist

- [ ] Does it do what the PR says?
- [ ] Does the project still run?
- [ ] Is the change small and clear?
- [ ] Are the names and messages easy to understand?
- [ ] Were only the expected files changed?

### How to write kind review comments

| ❌ Harsh | ✅ Helpful |
|---|---|
| "This is wrong." | "I think this may break when the list is empty. Could we check that case?" |
| "Bad name." | "Maybe rename `x` to `userName` so it's easier to read?" |
| "Why did you do this?" | "Can you explain why you chose this approach? I'd like to learn." |

> 🌟 Review the **code**, never the **person**.

### Merging

When the PR is approved and shows **no conflicts**:

1. Click **Merge pull request** → **Confirm merge**.
2. Click **Delete branch** (keeps GitHub tidy).
3. Everyone runs `git switch main` + `git pull`.

---

## 9. Merge Conflicts — Don't Panic! 😌

### What is a merge conflict?

Two people changed **the same line** of the same file. Git doesn't know whose version to keep, so it asks you.

> ✅ A conflict is **normal**. It does **not** mean you did something wrong.

### Simple example

The file `team.txt` has:

```
Team Members:
1. Lead
```

- **Asha** adds `2. Asha` on the line under `1. Lead` → her PR is merged first.
- **Ravi** also adds `2. Ravi` on the **same** line → when he tries to merge, **conflict!**

### What a conflict looks like in the file

```
Team Members:
1. Lead
<<<<<<< HEAD
2. Ravi
=======
2. Asha
>>>>>>> main
```

| Marker | Meaning |
|---|---|
| `<<<<<<< HEAD` | Start — **your** version |
| `=======` | Divider |
| `>>>>>>> main` | End — the **other** version (already in `main`) |

### How to fix it — step by step

**1. Bring the latest `main` into your branch**

```bash
git switch main
git pull
git switch feature/add-ravi
git merge main
```

Git says: `CONFLICT ... Automatic merge failed`. That's okay!

**2. Open the file in VS Code.** You will see small buttons above the conflict:

`Accept Current Change` · `Accept Incoming Change` · `Accept Both Changes` · `Compare Changes`

**3. Decide what to keep**

| Situation | Click |
|---|---|
| Keep only my version | Accept Current Change |
| Keep only their version | Accept Incoming Change |
| Both are needed | **Accept Both Changes** |

For our example, both names are needed → **Accept Both Changes**. Then fix the numbering by hand:

```
Team Members:
1. Lead
2. Asha
3. Ravi
```

**4. Clean up.** Make sure **no** `<<<<<<<`, `=======` or `>>>>>>>` lines remain. Press `Ctrl + Shift + F` and search for `<<<<` to be sure.

**5. Save, then finish**

```bash
git add .
git commit -m "fix: resolve conflict in team.txt"
git push
```

**6. Go back to the PR on GitHub.** The conflict warning is gone. ✅

### How to avoid conflicts

- 📂 Work in **different files** from your teammates when possible.
- 🔄 **Pull often** — at the start of every work session.
- 📏 Keep PRs **small** and merge them **quickly**.
- 💬 Before editing a shared file, **tell the team**.

---

## 10. Team Rules (Copy These Into Your Group Chat)

1. ❌ **Never push directly to `main`.**
2. 🌿 **One task = one branch = one PR.**
3. 🔄 **Pull before you start working.** Every time.
4. 👀 **Every PR gets one review** before merging.
5. 📂 **Stay in your own files.** Tell others before touching theirs.
6. 📦 **Only the Lead installs new packages** (so `package.json` doesn't conflict).
7. 🧪 **Run the project before opening a PR.** No errors.
8. 💬 **Daily check-in** (in chat, 2 minutes): *What I did · What I'll do · Where I'm stuck.*
9. 🤝 **Be kind** in reviews and chat.
10. 🆘 **Ask early.** Stuck for 20 minutes = ask the team.

---

## 11. Practice Exercises (Do These Before the Real Project)

Use a practice repo (e.g. `team-practice` with just a README). It takes about 30 minutes.

### Exercise 1 — Your first PR (everyone, together)

1. Lead creates the repo, invites everyone (Section 6).
2. Everyone clones the repo.
3. Each member creates a branch: `feature/add-<yourname>`.
4. Each member creates a **new file** called `<yourname>.txt` with one line about themselves.
5. Commit, push, open a PR, ask a teammate to review.
6. Merge all PRs.

✅ **Done when:** the `main` branch has everyone's file and every PR has a review.

> 💡 Since each person made a **different file**, there are **no conflicts**. This shows why separate files = peaceful teamwork.

### Exercise 2 — Create a conflict on purpose 💥

1. Lead adds a file `team.txt` containing:
   ```
   Team Members:
   1. Lead
   ```
   Commit through a branch + PR and merge. Everyone pulls `main`.
2. **Everyone** creates a branch and adds **one line** with their name **right under `1. Lead`**.
3. Everyone pushes and opens a PR.
4. Merge the first PR. The others will show **"This branch has conflicts"**.
5. Each person fixes their own conflict using Section 9.

✅ **Done when:** `team.txt` lists everyone and each person has fixed (or watched) one conflict.

### Exercise 3 — Review practice

1. Each person reviews **one teammate's** PR.
2. Leave **one kind comment** on a line.
3. Choose **Approve** or **Request changes**.
4. The author reads the comment and makes a fix (a new commit on the same branch — the PR updates automatically!).

### Exercise 4 — Oops, I forgot to make a branch!

1. On `main`, make a small change and commit it (**don't push!**).
2. Realize you should have used a branch.
3. Fix it:
   ```bash
   git switch -c feature/my-work
   ```
   Your commit moves with you to the new branch.
4. Push the new branch and open a PR as usual.

---

## 12. Troubleshooting

| Problem | Why it happens | Fix |
|---|---|---|
| `fatal: not a git repository` | Terminal is in the wrong folder | `cd` into your project folder |
| `Permission denied` / `403` | Invite not accepted or wrong GitHub account | Accept the invite email; check your login |
| `! [rejected] ... fetch first` | A teammate pushed before you | `git pull`, then `git push` |
| `Your local changes would be overwritten` | You have unsaved Git changes | Commit first (`git add .` + `git commit`), then pull |
| I committed on `main` by mistake | Forgot the branch | Before pushing: `git switch -c feature/my-work` (Exercise 4) |
| Conflict markers `<<<<` still in my file | Conflict not fully fixed | Search for `<<<<`, delete the markers, test, commit |
| `git push` asks to set upstream | New branch, first push | Use `git push -u origin <branch-name>` |
| Can't see teammate's branch | Not fetched yet | `git fetch`, then `git switch <branch-name>` |
| Project won't run after pulling | New packages were added | Run `npm install` |

**🚑 Emergency:** If your branch is a total mess, don't panic. Copy your changed files to the Desktop. Ask the Lead or trainer to help you create a fresh branch from `main`, then paste your files back. Nothing on GitHub is lost.

---

## 13. Git Cheat Sheet

| I want to… | Command |
|---|---|
| Download a project | `git clone <url>` |
| See what changed | `git status` |
| List my branches | `git branch` |
| Go to `main` | `git switch main` |
| Get the latest team work | `git pull` |
| Create + switch to a new branch | `git switch -c feature/name` |
| Switch to an existing branch | `git switch feature/name` |
| Stage all changes | `git add .` |
| Commit | `git commit -m "type: message"` |
| Push a new branch (first time) | `git push -u origin feature/name` |
| Push again | `git push` |
| See history | `git log --oneline` |
| Bring `main` into my branch | `git switch main` → `git pull` → `git switch my-branch` → `git merge main` |
| Undo changes in one file (⚠️ can't undo this) | `git restore path/to/file` |
| Delete a merged local branch | `git branch -d feature/name` |

---

## 14. Quick Daily Checklist ✅

**Start of work:**
- [ ] `git switch main` → `git pull`
- [ ] `git switch -c feature/<task>`

**While working:**
- [ ] Small changes → save → check it runs
- [ ] Commit often with clear messages

**End of work:**
- [ ] `git push`
- [ ] Open a PR → ask a teammate to review
- [ ] Review at least one teammate's PR
- [ ] Post your daily check-in in the group chat

---

## 🔀 Appendix — Fork Workflow (Only If Your Trainer Asks)

In the **fork workflow**, each member works on their **own copy** (a *fork*) of the Lead's repo and sends PRs *across* repos. Members don't need to be collaborators.

### One-time setup per member

1. Open the Lead's repo on GitHub → click **Fork** → create the fork in your account.
2. Clone **your fork**:
   ```bash
   git clone https://github.com/<your-username>/team-practice.git
   cd team-practice
   ```
3. Add the Lead's repo as `upstream`:
   ```bash
   git remote add upstream https://github.com/<lead-username>/team-practice.git
   git remote -v
   ```
   You should see two names: `origin` (your fork) and `upstream` (the Lead's repo).

### Daily workflow changes

```bash
# Start of every session — sync your fork with the team's main
git switch main
git pull upstream main
git push origin main

# Then work as usual
git switch -c feature/add-my-name
git add .
git commit -m "docs: add my name"
git push -u origin feature/add-my-name
```

### Opening the PR

On **your fork** on GitHub, click **Compare & pull request** and check:

- **base repository:** the Lead's repo · **base:** `main`
- **head repository:** your fork · **compare:** your branch

Reviews, conflicts and merging work exactly the same as in Sections 8 and 9.

---

### 🎉 Remember These 3 Habits

1. **Pull before you start.**
2. **Small branches, small PRs, quick reviews.**
3. **Talk early — a 2-minute question saves a 2-hour problem.**
