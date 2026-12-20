# New here? Start on this page

Work through this at your own speed while the class goes on. When you reach the end, you can join the class steps. Raise your hand any time you are stuck for more than five minutes.

## 1. Check what you have

- A laptop: macOS 13 or later, Windows 10 or later, or Linux.
- The wifi working.
- An account that can use Claude Code: a paid Claude plan, or a Claude Console account with credit. **No account? Don't buy one just for tonight.** Sit with someone who has one and work as a pair.

## 2. Open a terminal

A terminal is a window where you type commands instead of clicking.

- **Mac:** press `Cmd` + `Space`, type `Terminal`, press `Enter`.
- **Windows:** press the `Windows` key, type `PowerShell`, press `Enter`.

Type this and press `Enter`. It prints the folder you are in.

```
pwd
```

## 3. Install Claude Code

Copy the line for your computer, paste it into the terminal, and press `Enter`. It can look stuck while it downloads. Give it a few minutes.

**Mac or Linux**

```
curl -fsSL https://claude.ai/install.sh | bash
```

**Windows (PowerShell)**

```
irm https://claude.ai/install.ps1 | iex
```

Now **close the terminal and open a new one**, then check that it worked:

```
claude --version
```

You should see a version number. If it says `claude` is not found, use the [official fix](https://code.claude.com/docs/en/troubleshoot-install#command-not-found-claude-after-installation) or raise your hand.

## 4. Make a folder and sign in

```
mkdir first-build
cd first-build
claude --permission-mode default
```

The first time, it opens your browser so you can sign in. Then come back to the terminal. If it asks whether you trust the folder, say yes, because you just made it.

The last part, `--permission-mode default`, makes Claude ask you before it changes files. Without it, Claude may start in a mode that asks much less often.

## 5. Say hello

Type this to Claude:

```
I'm new to this. In three short sentences, what can you do in this folder, and what will you ask me before doing?
```

If you got an answer, you have caught up. Type `/exit` to leave Claude, then [go to step 1 of the class](/class/1/).

## Four rules for tonight

1. **Read before you approve.** Started the way shown above, Claude asks before it changes files and before most commands. If you don't understand a request, ask it to explain.
2. **Never paste a password or key** into the chat.
3. **Stay in your practice folder.** Don't start Claude in a folder with private or work files.
4. **Press `Esc` to stop it** at any time.

## Read more later

Phillip Wessels' beginner posts cover each of these properly:

- [Operating systems, terminals and shells](https://pawper.dev/l/operating-systems-terminals-shells/)
- [The command line](https://pawper.dev/l/the-command-line/)
- [Installing VS Code](https://pawper.dev/l/editors-ides-installing-vs-code/)
- [Passwords and basic security](https://pawper.dev/l/guide-password-management-cybersecurity-beginners/)
- [AI and LLM tools](https://pawper.dev/l/llms-ai-claude-tools/)

Claude's own [terminal guide](https://code.claude.com/docs/en/terminal-guide) and [quickstart](https://code.claude.com/docs/en/quickstart) are good too.
