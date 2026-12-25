# upload-check (free Claude skill)
Checks a video's script, title and thumbnail text against 10 YouTube monetization mistakes before you upload, and quotes the policy line behind every warning.

Install: copy the `upload-check` folder into `.claude/skills/` (Claude Code) or add it as a skill in Claude. Python 3, no extra packages.
Use: "run the upload check on this script", or directly:
    python scripts/upload_check.py --script script.txt --title "My title" --thumb "THUMB TEXT" --past old_script.txt
A helper, not a guarantee: YouTube's reviewers make the decision.
