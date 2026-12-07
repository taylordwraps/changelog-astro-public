# Creating this repository on GitHub

> **None of this is run until the shop's owner agrees.** This repository is the public twin of the Taylor'd Wraps
> AstroLog. Today it exists on one computer only, waiting for its first build. Nothing is on GitHub, nothing is
> published, and no helper runs these lines. They are for the person who looks after the home (`@drasticstatic`),
> to run himself, after the owner's yes.

This file is public once the repository is, so it names no folder on anyone's computer. The full sequence, with the
lines that create and push both repositories from their folders, is in `CREATE-ON-GITHUB.md` of the private source,
`taylordwraps/changelog-astro`. The source is created first; this twin second.

## The lines for this twin, in order

Run from a terminal whose working folder is this repository's clone:

```sh
# 1. Create the twin, public from the moment it exists, and push main
! gh repo create taylordwraps/changelog-astro-public --public --source=. --remote=origin --push

# 2. Merge commits only, at once: GitHub starts every new repository with squash and rebase allowed
#    (run this one line from a clone of drasticstatic/my-template, where the script lives)
! sh scripts/set-merge-methods.sh --fix taylordwraps/changelog-astro-public

# 3. Its description and topics
! gh repo edit taylordwraps/changelog-astro-public --description "📜 The Taylor'd Wraps AstroLog: everything done to the shop's home on GitHub, in plain words. Built pages only, copied by a machine; nobody edits it by hand. 🚐" --add-topic astrolog,changelog,astro,github-pages,public-twin --homepage https://taylordwraps.github.io/changelog-astro-public/

# 4. Private vulnerability reporting
! gh api -X PUT repos/taylordwraps/changelog-astro-public/private-vulnerability-reporting --silent

# 5. Pages, served from main
! gh api -X POST repos/taylordwraps/changelog-astro-public/pages -f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/' --silent

# 6. main cannot be deleted
! gh api -X POST repos/taylordwraps/changelog-astro-public/rulesets -f name="twin: no deletion" -f target=branch -f enforcement=active -F 'conditions[ref_name][include][]=refs/heads/main' -F 'conditions[ref_name][exclude][]' -F 'rules[][type]=deletion' --silent
```

The lane key (`sh scripts/setup-lane-keys.sh`) and the first sync (`gh workflow run sync-public.yml -R
taylordwraps/changelog-astro`) are run from the private source, after both repositories exist. About three minutes
after the first sync, the pages answer at <https://taylordwraps.github.io/changelog-astro-public/>, asking search
engines not to list them.

## What the sync leaves alone

The automatic copy replaces everything here with the last build, except this repository's own four files:
`README.md`, `LICENSE`, `LICENSE-CONTENT` and this one. Nobody edits the rest by hand.
