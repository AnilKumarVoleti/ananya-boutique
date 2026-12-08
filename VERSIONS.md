# Versions

Two published versions of the site live in this repository, so nothing is ever lost.

| Version | URL | What it is |
|---|---|---|
| v3 (current) | `/` | Script line and footer wordmark removed, five pieces withdrawn, new hair-accessories and pattu-saree cards, filters dropped, 11 pieces |
| v2 | tag `v2`, release page | Logo, Marcellus/Italianno type, own studio photography on one consistent dark backdrop, compact category cards, endless horizontal lookbook, "custom stitching" copy |
| v1 | `/v1/` | The first build: photographic grid lookbook, Cormorant/Parisienne type, original photo backgrounds, hair-accessory SVG illustration |

## Reverting

The git history holds both. To go back to v1 in the working copy:

    git checkout v1 -- .
    git checkout v1          # detached, or: git switch -c back-to-v1 v1

To go back to v2:

    git checkout main

Tags: `v1` (first build), `v2` (second build), `v3` (current).

Every tag is also published as a GitHub Release, so the exact zip of any version can be
downloaded from the repository's Releases page.

A plain copy of v1 also sits outside the repo at
`~/Desktop/ananya-boutique-v1-backup/` (opens by double-clicking `index.html`).

## Taking it down

    gh repo delete <owner>/ananya-boutique --yes

Deleting the repository removes both published URLs immediately.
