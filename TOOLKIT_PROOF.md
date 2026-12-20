# Agent Toolkit Proof — Status (honest record, 2026-12-20)

## Official requirement
Submission must include proof that the Amplify skill was installed in the AWS
Agent Toolkit and used to build the app
(builder.aws.com Amplify Your Ideas requirements, item 1).
Official install command (AWS Amplify docs, "Deploy with AI coding agents"):

```
aws agent-toolkit add-skill --skill-name aws-amplify
```
Prerequisites: latest AWS CLI v2 (2.43.0+ for `aws amplifygen3`), sign in to
the AWS CLI, restart the coding agent after installing.

## What was actually done on this machine (2026-12-20)
- Installed AWS CLI v2.44.5 locally:
  `aws-cli/2.44.5 Python/3.14.10 Linux/7.0.0-58-generic`
  (installer itself suggests: "run 'aws configure agent-toolkit' to set up
  AWS skills and the AWS MCP server for your AI coding agent(s)").
- Ran: `aws agent-toolkit add-skill --skill-name aws-amplify --region us-east-1`
  - First result: `An error occurred (ParamValidation): No supported AI
    coding agents found.` — this machine's agent (Muse) is not one of the
    coding agents the Toolkit auto-detects (e.g. Kiro CLI, Claude Code).
  - After creating a standard agent config directory, the command reached
    the network step but failed repeatedly with a proxy connection error to
    the AWS endpoint from this sandbox. The skill was therefore **not**
    successfully installed here, and DrawRadar's code was written before
    this attempt. We do not claim otherwise.

## Shortest path for joy to produce valid proof (needs joy's account/device)
Option A (computer, ~5 min):
1. Install AWS CLI v2 latest: https://aws.amazon.com/cli/
2. `aws configure` / sign in with the AWS account that hosts DrawRadar.
3. Install a supported coding agent if none present (Kiro CLI or Claude Code).
4. Run `aws agent-toolkit add-skill --skill-name aws-amplify`
5. Restart the agent, open the drawradar repo, ask it an Amplify question
   (e.g. "check my Amplify deployment status") so the skill is visibly used.
6. Screenshot steps 4–5; attach to the submission as proof.

Option B (phone only): in the Amplify console for the drawradar app, use
"Sync app content to coding agent" and screenshot the flow; if Builder Center
accepts console-side evidence, submit that. If it insists on the CLI skill
install screenshot, Option A is required before the Jan 15, 2027 deadline.

## Do not submit false proof
Until one option above is completed, mark this item as pending in the
submission checklist rather than claiming the skill was installed/used.
