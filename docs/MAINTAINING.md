# Maintaining Better Bookmark

A record of how this project is published, what accounts and settings are involved, why it was set up this way, and what to do when something goes wrong. Written for the maintainer and for any AI assistant helping them. Code-level guidance lives in [`AGENTS.md`](../AGENTS.md).

## At a glance

| What                     | Where                                                                                               |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| Source code (public)     | [github.com/nischal-masand/Better-bookmark](https://github.com/nischal-masand/Better-bookmark)      |
| Private copy (work)      | [gitlab.com/nischal_masand/Better-bookmark](https://gitlab.com/nischal_masand/Better-bookmark)      |
| Installable package      | [npmjs.com/package/better-bookmark](https://www.npmjs.com/package/better-bookmark)                  |
| GitHub account           | `nischal-masand`                                                                                    |
| npm account              | `nischalmasand` (no hyphen)                                                                         |
| License                  | MIT                                                                                                 |
| Latest published version | 1.1.0, published by hand on 2026-09-21 from commit `a0819a3` on `main`                              |
| Automatic checks         | `.github/workflows/ci.yml`: every push to `main` and every pull request                             |
| Automatic publishing     | `.github/workflows/release.yml`: runs when a `vX.Y.Z` tag is pushed                                 |
| Work in progress         | A new look for the library: [`REDESIGN.md`](REDESIGN.md), prototypes on the `ui-experiments` branch |
| Not yet released         | Everything in History after 2026-09-21's npm entry is on `main` but not in an npm release           |

## Glossary

- **GitHub**: where the code lives. Public, so anyone can read it, report problems, or suggest changes.
- **GitLab**: a service like GitHub. A private copy of the code lives there for the work computer, which cannot reach GitHub.
- **npm**: the store that hosts the ready-to-run package. Publishing puts a new version on the shelf.
- **npx**: the command that fetches a package from npm and runs it in one step. It's how users install this app.
- **Pull request (PR)**: a proposed set of changes on GitHub, shown side by side for review before it's accepted.
- **Merge**: accepting a pull request into `main`, the official version of the code.
- **CI**: the automatic checks GitHub runs on every change (tests on Windows, macOS and Linux). Green means everything passed.
- **Tag / release**: a label on a specific version of the code, such as `v1.2.0`. Pushing a tag is what triggers publishing.
- **2FA**: two-factor authentication. A second check after your password, here your PIN, fingerprint or face, or a phone passkey.
- **Trusted publishing**: npm is told to accept new versions that come from this repository's release workflow. No password or access token is stored anywhere for it.

## How people install it

**Most people:** `npx better-bookmark`, then open `http://127.0.0.1:8765`. Needs Node 20.11+ and Chrome. The same package works on Windows, macOS and Linux. To make sure they get the newest version, users can run `npx better-bookmark@latest`.

**People working on the code:** clone the repository, `npm install`, `npm run build`, `npm start`. See `CONTRIBUTING.md`.

Where the user's library is stored:

| Installed via | Location                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `npx`         | Windows `%APPDATA%\better-bookmark` · macOS `~/Library/Application Support/better-bookmark` · Linux `~/.local/share/better-bookmark` |
| Source clone  | `data/` inside the project folder                                                                                                    |

## Working from another computer

The maintainer works on this project from more than one computer. Everything needed to carry on lives in this repository: `AGENTS.md`, this file and `REDESIGN.md`. An AI assistant's own memory, and the claude.ai prototype pages, stay with the computer and account they were made on. So when a lasting decision is made, write it here too, not only in the assistant's memory.

Setting up a new computer:

1. Install **Git** (git-scm.com) and **Node.js** 20.11 or newer, the LTS download from nodejs.org.
2. Get the code: `git clone https://github.com/nischal-masand/Better-bookmark.git`, then `cd Better-bookmark` and `npm install`. On the work computer, where GitHub is blocked, clone `https://gitlab.com/nischal_masand/Better-bookmark.git` instead.
3. Tell Git who is committing, once per computer: `git config --global user.name "Nischal Masand"` and `git config --global user.email` with the maintainer's own address.
4. Sending changes back needs a sign-in on that computer. The first `git push` opens a browser window to sign in: GitHub account `nischal-masand`, or on the work computer a GitLab account: `nischal_masand` (the owner) or the work-email account `nischal.masand` (added as Maintainer, so it can save to `main` too). The sign-in is the maintainer's to do.
5. Check it works: `npm test`, then `npm run demo` and open `http://localhost:5173`.
6. For the redesign: `git switch ui-experiments` and open the files in `experiments/` in a browser.

**The code lives in two places, and they do not update each other.** GitHub is the main, public home, and the only place a release can be made from. GitLab holds a private copy for the work computer. On the work computer, plain `git pull` and `git push` use GitLab. On the home computer, `origin` is GitHub and a second destination named `gitlab` is GitLab, so carry work across both ways:

- Before starting at home: `git pull gitlab main`, to bring in anything done at work.
- After pushing at home: `git push gitlab main` as well, so the work computer sees it. Do the same for `ui-experiments` when it changes.

GitLab ignores `.github/workflows/`, so nothing runs automatically there: no checks, no publishing.

**The library is per computer.** `data/` is never in Git, so a new computer starts with an empty library and fills it from _that_ computer's Chrome bookmarks. Tags, notes and hidden bookmarks from another computer do not follow.

**`npm run demo` is the way to work on the UI without Chrome or the extension.** It runs the app with live reloading on a sample library: about a hundred public links from the maintainer's "AI things" folder, sorted into six folders with subfolders, plus two deliberately broken links for the Dead links view. It never reads the computer's own Chrome profile and keeps its data in `demo-data/` (not in Git); `npm run demo -- --reset` starts it over. Its server runs on port 8799, never 8765, so an installed extension can never act on it. The sample is `demo/Bookmarks`, built from the real folder the same way as the README screenshots' demo below, with personal and tracking links removed. A new demo starts from `demo/library/`, a saved copy of that library already filled in, pictures included, so it needs no internet and fetches nothing. The pages' full text is left out of that copy, since it is the sites' own writing; titles, descriptions and pictures are kept. `scripts/demo-snapshot.mjs` explains how to refresh it.

**On a work computer,** company settings may block parts of the setup: installing Node, Chrome's Developer mode (needed to load the extension), or reaching npm through a company proxy. The code, the tests, `npm run demo` and the prototype pages need none of those. Anything that publishes (a push to `main`, a release) is still the maintainer's call, wherever it is done from.

## Releasing a new version

Nothing needs to be run by hand on npm any more. The whole process:

1. Make and merge the changes into `main`, with CI green.
2. Change `"version"` in `package.json`, for example `1.1.0` → `1.2.0`, and commit it to `main`.
   - Small fix: bump the last number (`1.1.1`). New feature: the middle one (`1.2.0`). Anything that breaks existing users: the first one (`2.0.0`).
   - If `extension/` changed, also bump `"version"` in `extension/manifest.json`. It's shown in the app's Settings, which is how you tell which extension copy a user has.
3. Tag and push:
   ```bash
   git tag v1.2.0
   ```
   ```bash
   git push origin v1.2.0
   ```
4. The **Release** workflow then, on its own:
   - refuses to continue if the tag and `package.json` disagree
   - runs typecheck, all tests, the build and the bundle smoke test (through `prepublishOnly`)
   - publishes to npm through trusted publishing, with a provenance badge
   - creates a GitHub Release with generated notes

**Checking it worked:** GitHub → **Actions** → the **Release** run is green; the npm package page shows the new version; `npm view better-bookmark version` prints it.

Version 1.1.0 was published by hand, so it has no git tag and no GitHub Release entry. The first automated release will be the first tag.

## Accounts and security settings

### GitHub

- Repository `nischal-masand/Better-bookmark`, public, default branch `main`.
- Commits made from the maintainer's laptop use GitHub's private "noreply" email (`255936256+nischal-masand@users.noreply.github.com`), set **for this repository only**. The personal email address is not in the public history.
- No repository secrets are needed. Publishing uses trusted publishing, not a token.

### npm

- Account `nischalmasand`, with **2FA turned on** using a security key (Windows Hello PIN, fingerprint or face).
- **Recovery codes** were shown once when 2FA was enabled. They are the only way back into the account if the laptop is lost. Keep them somewhere safe, outside this repository.
- Package settings (npmjs.com → `better-bookmark` → **Settings**):
  - **Trusted Publisher → GitHub Actions**
    | Field                | Value                                                        |
    | -------------------- | ------------------------------------------------------------ |
    | Label                | `GitHub release workflow`                                    |
    | Organization or user | `nischal-masand`                                             |
    | Repository           | `Better-bookmark`                                            |
    | Workflow filename    | `release.yml`                                                |
    | Environment name     | _(empty)_                                                    |
    | Allowed actions      | `npm publish` ticked (`npm stage publish` is always allowed) |
  - **Publishing access**: _Require two-factor authentication and disallow bypass 2FA tokens_ (the recommended, strictest option).
- **No npm access tokens exist** for this package, and none are needed.

If the repository or workflow file is ever renamed, the trusted publisher must be deleted and recreated with the new values. npm does not allow editing those fields.

## Decisions and why

| Decision                                                              | Why                                                                                                                                                                                                                                                                                                                       |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **MIT license**                                                       | The most permissive and familiar choice, with the least friction for contributors.                                                                                                                                                                                                                                        |
| **Source install first (v1.0), `npx` second (v1.1)**                  | The repository could go public immediately. The riskier packaging change (moving where user data lives) was done separately and carefully, before anyone had data to migrate.                                                                                                                                             |
| **One npm package for every OS**                                      | The package is plain JavaScript. The only platform-specific parts, `better-sqlite3` and `sharp`, download the right native binary for each user's OS and CPU at install time. No separate Windows or Mac builds are needed.                                                                                               |
| **Server bundled with esbuild**                                       | `tsc` can't compile this codebase (imports carry `.ts` extensions), and shipping `tsx` to users would be slow. The bundle also means users install only the two native modules (45 packages total) instead of the whole dev toolchain.                                                                                    |
| **Library stored in the per-user folder under `npx`**                 | `npx` runs from npm's cache, which npm clears on its own schedule. A database stored beside the code would eventually disappear with every bookmark, tag and note in it.                                                                                                                                                  |
| **Extension copied into the data folder under `npx`**                 | Chrome reloads an unpacked extension from disk on every launch, so the folder users point Chrome at must outlive npm's cache. It's re-copied on every start, so upgrading the app upgrades the extension.                                                                                                                 |
| **Extension installed "unpacked", not from the Chrome Web Store**     | Free and immediate. A store listing needs a developer fee, a review, store images and a hosted privacy policy. Possible later.                                                                                                                                                                                            |
| **Autostart scripts are Windows-only**                                | They're PowerShell and live in the repository. Mac and Linux users start the app themselves or point their login-items mechanism at `npx better-bookmark`.                                                                                                                                                                |
| **Tests run on a checked-in sample bookmarks file**                   | So they run anywhere, including GitHub's machines with no Chrome installed. `BB_TEST_REAL_PROFILE=1 npm test` runs them against a copy of a real profile before a release.                                                                                                                                                |
| **README screenshots show the maintainer's "AI things" folder**       | The maintainer chose these on purpose: all public sites, and a better showcase than a generic list. They are copied into a separate demo library (see "Regenerating the README screenshots"), so the real database and the rest of the real bookmarks never appear. Replaced the original demo library of ~30 dev sites.  |
| **Trusted publishing instead of an npm token**                        | There's no secret to leak, store or rotate. npm is also restricting tokens that bypass 2FA (account actions from August 2026, direct publishing from January 2027), and trusted publishing is its recommended replacement.                                                                                                |
| **Direct `npm publish` rather than staged publishing**                | Staged publishing would require approving every release on npmjs.com with the security key. Direct publishing is safe enough here because only the maintainer can push tags to the repository. To tighten it later: untick **Allow npm publish** on npm and change `npm publish` to `npm stage publish` in `release.yml`. |
| **One Chrome folder per bookmark; tags for filing in several places** | Chrome gives each bookmark exactly one folder. The same link in two folders is two separate bookmarks, which then drift apart when one is edited or deleted. So "put this in several places" is done with the library's own tags, which stay in the library and are never written to Chrome. Agreed 2026-11-24.           |
| **Prettier, no ESLint; LF line endings**                              | TypeScript's strict settings already catch most of what ESLint would. The tree had mixed Windows and Unix line endings; `.gitattributes` now keeps it consistent.                                                                                                                                                         |

## Troubleshooting

**The security-key / passkey popup never appears (npm 2FA setup, or saving npm settings).**
A password-manager browser extension, such as LastPass, can intercept these prompts and fail without showing anything. Use a browser without the extension (Microsoft Edge is built into Windows), or turn the extension off temporarily at `chrome://extensions`.

**npm keeps asking for the password when saving a package setting, and the change never saves.**
Same cause: the step after the password is a security-key check, and the extension is blocking it. Do it in Edge.

**`npm publish` fails with `E403 ... Two-factor authentication or granular access token with bypass 2fa enabled is required`.**
2FA isn't enabled on the npm account yet. Turn it on first. This only matters for publishing by hand; automated releases don't use it.

**The Release workflow stops at "Check the tag matches package.json".**
The tag and `package.json` disagree, for example the tag is `v1.2.0` but `package.json` still says `1.1.0`. Fix `package.json`, commit, then delete and re-push the tag:

```bash
git tag -d v1.2.0
```

```bash
git push origin :refs/tags/v1.2.0
```

Then tag and push again.

**The Release workflow fails at "Publish to npm" with a 401, 403 or 404.**
The trusted-publisher fields on npm must match exactly: `nischal-masand`, `Better-bookmark` (capital B), `release.yml`. Also check the version number hasn't already been published; npm never allows reusing one.

**`npx ./some-file.tgz` fails on Windows with `'D:/Work/Experiments/Better' is not recognized`.**
npx splits local paths that contain spaces. Copy the `.tgz` to a folder with no spaces. Users installing from npm by name are unaffected.

**"Better Bookmark is already running at http://127.0.0.1:8765".**
Another copy is running, usually the Windows autostart one. That's harmless; the second copy exits by design.

**CI fails on only one operating system.**
Open the failing job under GitHub → **Actions**. The smoke test step prints the server's own output when it fails.

## Keeping personal data out of the repository

`data/` holds the maintainer's real bookmark database and cached images. `.gitignore` excludes it, along with `web/dist/`, `dist/`, `node_modules/` and `*.tgz`. Before any public push, this must print nothing:

```bash
git ls-files | grep -Ei '(^|/)data/|\.db|thumbs/|icons/' | grep -v -e '^extension/icons/' -e '^demo/library/'
```

`extension/icons/` is the extension's own toolbar icon, not cached site icons, so it is allowed through. So is `demo/library/`, the sample library behind `npm run demo`: public links only, never the real database.

The npm package is limited by the `files` list in `package.json` to `bin/`, `dist/`, `web/dist/` and `extension/`, plus the README, license and `package.json`. Check with `npm pack --dry-run` before publishing by hand.

## Regenerating the README screenshots

The pictures in `docs/images/` come from a separate demo copy of the app, never from the real library. The helper scripts are not in the repository, because one of them reads the real Chrome profile. These are the steps to rebuild them:

1. **Build a demo `Bookmarks` file in a scratch folder.** Copy just the "Bookmarks bar/AI things" folder out of the real profile, split it into three subfolders (_UI kits_, _Agent skills & MCP_, _Motion & video_), add two deliberately broken links for the Dead links picture, give every entry fresh ids, strip tracking parameters such as `utm_*` and `fbclid` from the links, and sign the file with `computeChecksum` from `server/src/chrome/checksum.ts`.
2. **Run the demo on a different port**, never 8765:

   ```bash
   BB_PORT=8799 BB_DATA_DIR=<scratch>/data BB_BOOKMARKS_PATH=<scratch>/Bookmarks npx tsx server/src/index.ts
   ```

   The different port matters. The real extension talks only to `127.0.0.1:8765`, so it can never see the demo's deletes, and nothing done in the demo can reach real Chrome. It also leaves the autostarted real server alone.

3. **Add demo tags, favourites, a note and two hidden duplicates** through the app's own API (`/api/bookmarks/batch`, `PATCH /api/bookmarks/:id`).
4. **Capture with headless Chrome using a throwaway profile folder**, at 1440×900. Close-ups (a card, dialogs, the popup) are taken at double resolution. The extension popup is `extension/popup.html` opened as a file, with the `chrome.*` calls and the server reply stubbed. The "Extension connected" picture comes from acting as the extension against the demo server (`/api/ext/ops`, then `/api/ext/results`).
5. **Shrink the PNGs** with `sharp` (`.png({ palette: true })`). The files drop to roughly a third of their size.

## History

- **2026-09-21: v1.0 public.** Git repository created; MIT license, public `package.json` metadata, tests switched to a checked-in sample file, CI on Windows, macOS and Linux, Prettier, `CONTRIBUTING.md`, `SECURITY.md`, issue templates, README screenshots from a demo library. Pushed to GitHub.
- **2026-09-21: v1.1, one-command install.** Server bundle, `npx better-bookmark` entry point, per-user data folder, extension copy, bundle smoke test, release workflow. Merged through pull request #1 with all checks green.
- **2026-09-21: npm.** npm account created with 2FA; version 1.1.0 published by hand; trusted publisher connected to `release.yml`; publishing access set to the strictest option.
- **2026-09-21: extension 1.1.0.** The toolbar button became the way into the library: an **Open library** button first, sync status and a **Sync now** link underneath. Renamed from "Better Bookmark Sync" to "Better Bookmark" and given a bookmark icon. Not yet in an npm release.
- **2026-09-21: README feature tour.** New screenshots from the maintainer's "AI things" folder, and a picture-led tour of the hover controls, hide vs delete, the extension, search, details, bulk actions, dead links and the light theme. The npm page picks up the new README at the next release.
- **2026-10-03 to 10-06: redesign prototypes.** Four rounds of clickable design prototypes; picks and open questions in [`REDESIGN.md`](REDESIGN.md).
- **2026-12-20: open tabs, copy links, calmer cards.** Bookmarks open in a Chrome tab get a green dot (the extension reports open tabs; the list is kept in memory only, never saved). **Copy links** copies a selection as a Markdown list. Pictures that would be cropped too hard are shown whole against a blurred copy, and a toolbar switch shows plain generated cards instead. A delete that never reaches Chrome now leaves the bookmark hidden and says so in the main banner. The extension gained the "tabs" permission, so existing users must press reload on it at `chrome://extensions` once.
- **2026-12-20: `npm run demo`.** A sample library from the "AI things" folder, saved with its pictures so it works offline, for UI work on a computer without the real profile or the extension. Also fixed `npm run dev`, where every change made through Vite's page (tag, hide, favourite) was refused as cross-origin: Vite's proxy now passes its own page's requests on as the server's own.
- **2026-12-20: private GitLab copy.** Both branches copied to `gitlab.com/nischal_masand/Better-bookmark` for the work computer, which cannot reach GitHub.
- **2026-12-20: prototypes saved.** The redesign prototype pages copied into `experiments/` on the `ui-experiments` branch, so they are not tied to one claude.ai account.

## Not done yet / ideas

- **The redesign.** Next step is the maintainer's feedback on the round-four Night Archive prototype, then confirming the Card Catalog home screen. See [`REDESIGN.md`](REDESIGN.md).
- **Save the current page from the extension's popup**, agreed but not built: one Chrome folder picker plus a free tag field (see the folders and tags decision above). Never create a second Chrome bookmark for the same link.
- **Next release:** bump the extension's own version in `extension/manifest.json` along with `package.json`. It is still 1.1.0 although it gained the "tabs" permission.

- **Chrome Web Store listing** for the extension, which would remove the Developer-mode "Load unpacked" step for users.
- **Autostart on macOS and Linux** (a `launchd` plist and a systemd user unit).
- **Staged publishing** for extra release security (see Decisions above).
- **A double-click desktop installer** (Electron or Tauri). Considered and deferred: it's much more work, needs per-OS builds, and trusted installers require paid code signing.
- From the README's "Not included" list: scheduled re-checks of link health, Edge and Firefox import, renaming or reordering bookmarks from the app.
- **Housekeeping:** the merged `v1.1-npx` branch can be deleted on GitHub.
