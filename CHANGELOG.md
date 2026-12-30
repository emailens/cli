# Changelog

## 0.14.15 - 2026-12-30

### Fixed

- **Engine 0.19.12** previews leave out what Yahoo Mail drops from an inline
  style: a `background-image` whose URL is in quotes, on the web and on Android,
  and on Android also a `font-family` that names a font in quotes.
- Outlook on iPhone previews: gradients are not drawn, as on Android.
- Outlook Classic previews: `font-family: inherit` draws in Cambria, and a VML
  shape that holds another shape loses the text in it.
- Design check: a too-wide email is shrunk the way each phone app does it, in
  the fonts that phone has. Outlook Classic ignores a width on the body.

## 0.14.14 - 2026-12-28

### Fixed

- **Engine 0.19.11** no longer reports elements as "too narrow" or "too wide"
  when they are not. In new Outlook the design is laid out at the window's
  width, as the app does. In Outlook Classic a button, tile or badge is measured
  as the box a reader sees, and an image that did not load is not measured.
- Outlook Classic previews: a bordered button is as wide as Outlook draws it,
  and an image with `height="auto"` and a later `height="40"` is 40px tall.
- New Outlook previews: images keep the size the email gives them.

## 0.14.13 - 2026-12-26

### Changed

- The React Email built into the CLI goes from 6.11.16 to **6.11.23**. It renders
  a template read from stdin or with `--format jsx`, and the ones given to
  `audit`, `analyze` and `preview`: a button keeps its `calc()` padding, an `Hr`
  its `borderColor`, and coloured Tailwind shadows no longer use `color-mix()`.
  `lint` and `react-email` already render with your project's own version.

### Fixed

- With `--json` or `--quiet`, `analyze`, `preview`, `audit`, `export` and `fix`
  exited with code 1 and no message when a template did not compile or a file
  was missing. The reason now goes to stderr; stdout stays clean for a script.
- Skipped screenshots are reported the same way.

## 0.14.12 - 2026-12-26

### Added

- **Engine 0.19.10** reports text that disappears in Apple Mail's dark mode: in
  an email that opts in with `color-scheme`, a pure white background is not
  painted, so black text sits on the dark window. Use `#fffffe`, or recolour
  both in a dark block. The dark preview shows it too.

### Fixed

- The dark-mode coverage warning no longer says Apple Mail keeps such a
  background white.

## 0.14.11 - 2026-12-26

### Changed

- **Engine 0.19.9**: dark previews follow what real apps drew of one newsletter.
  Apple Mail leaves an email with its own page colour as it is, Outlook on the
  web and on iPhone keep each colour's hue, and so does Gmail on iPhone.
- `font-variant-caps` is dropped for Yahoo on the web, Yahoo for Android and
  Outlook Classic, and Gmail for Android draws no underline on an unstyled link.
- The dark-mode contrast check no longer warns about grey text on near-white.

## 0.14.10 - 2026-12-24

### Added

- **Engine 0.19.8** warns about an inline `color:#fff!important`: with no space
  before the `!`, Outlook Classic reads no colour and the text turns black.

### Changed

- Four findings that cost points for nothing are gone: a white body background,
  `overflow-wrap: anywhere` on words that fit their line, `box-sizing` beside a
  zero padding, and `text-decoration-line` that repeats `text-decoration`.

## 0.14.9 - 2026-12-23

### Added

- **Engine 0.19.7** reports text Outlook Classic does not draw: a line-height
  that is a number above 0 and below 1, such as `line-height: 0.94` on a
  headline. It is an error, and the advice gives the px value to write.

### Changed

- Scores rise for many emails: findings that cost points for something the
  client draws correctly are gone, mostly in Outlook Classic, Yahoo Mail and
  Proton Mail. A style rule that reaches no element no longer counts.
- Yahoo Mail on the web now warns about `box-shadow`, which it drops.
- Previews draw the fonts, centring and phone widths of the real clients more
  closely.

## 0.14.8 - 2026-12-20

### Changed

- **Engine 0.19.6**: the border-radius fix for Outlook Classic gives every
  client the same button; its HTML link is now sized like its VML button.

### Fixed

- `inbox begin` and `inbox wait` read test and run IDs that begin with "-"
  (about 1 in 64). Before, such an ID was read as flags, and `inbox wait`
  could wait on any email instead of the one sent.

## 0.14.7 - 2026-12-18

### Changed

- **Engine 0.19.5**: dark mode previews Outlook for Android and Yahoo Mail the
  way the real apps draw it, Outlook Classic layout matches today's Outlook on
  178 of 179 test cases, and `[if !gte mso 9]` blocks are read as "not Outlook".

## 0.14.6 - 2026-12-17

### Changed

- **Engine 0.19.4**: gradient text previews the way Outlook and Yahoo Mail draw
  it, the new Outlook counts as supporting gradients, and Yahoo Mail on the web
  is laid out in its real message column.

## 0.14.5 - 2026-11-18

### Changed

- **Engine 0.19.3**: update the bundled analysis engine to the latest release.

## 0.14.4 - 2026-11-18

### Changed

- **Engine 0.19.2**: React Email 6 imports compile through the current
  `react-email` package. Design checks share image fetches between both pages,
  choose the placement with the least pixel difference, simulate Apple Mail's
  forced darkening, and preserve fixed image widths in Gmail Android.

## 0.14.3 - 2026-11-17

### Fixed

- **`emailens inbox wait`** keeps each server poll below the app proxy timeout
  and retries transient gateway responses, while preserving the overall wait
  window.

## 0.14.1 - 2026-11-12

### Fixed

- **Engine 0.19.1**: `emailens design` no longer reads this machine's fonts
  as a change. On Linux, where the GitHub Action runs, an email the client
  keeps could come back "Needs work". The design page now draws with the
  same stand-in fonts as the live preview. When those fonts cannot be
  fetched, the command now says so on stderr instead of falling back
  silently.

## 0.14.0 - 2026-11-12

### Added

- **`emailens design <file>`** says, per client, whether the email still looks
  like its design in our live preview: Ready, Needs work or Broken, with the
  reasons (columns that stack, a button that moved, a fill that went missing).
  It is the verdict the Emailens email page shows. It draws both pages in a
  browser: Browserless when `BROWSERLESS_URL` is set, otherwise a local
  Chromium through the optional `playwright-core`. It exits 1 on Broken, or on
  Needs work with `--strict`. With the optional `sharp` installed it also
  compares screenshots of the two pages pixel by pixel, as the hosted check
  does.

### Changed

- **Engine 0.19.0**: the design check runner and its pixel line, and
  `measureGap` fitting at full size, so identical shots no longer read as
  different.

## 0.13.19 - 2026-11-11

### Changed

- **Engine 0.18.22**: Yahoo Mail web keeps `background-size` written on its
  own (only the size inside the `background` shorthand is ignored), so
  pictures sized `cover` no longer draw zoomed and cropped. The new Outlook
  for Windows reads `@media` width queries at its window width and loads no
  web fonts. Gmail's `<style>` inlining follows CSS specificity, and Gmail web
  links take Gmail's own colour where real Gmail does.

## 0.13.18 - 2026-11-09

### Added

- **`emailens react-email [dir]`** lints a React Email project with nothing to
  set up: it finds `emails/` or `src/emails/` and renders each template with
  the project's own esbuild, React and React Email, using its `PreviewProps`.
  Local imports, npm packages and tsconfig paths work. `lint <folder>` does
  the same on a named folder. `--watch` re-checks on save, `--gate` checks
  each email against the last version that passed (Pro), and `--email-type`
  (or `emailType` in `.emailensrc`) marks transactional mail.
- React Email 6 support: templates that import from `react-email` render
  through it.

### Changed

- **Engine 0.18.21**: React Email 6 imports compile in the sandbox; zero
  padding no longer warns in Outlook Classic; `visibility` and `text-shadow`
  are unsupported in Yahoo Mail (web and Android), and `visibility` in
  Outlook Android, from our own real-client captures.

## 0.13.17 - 2026-11-06

### Changed

- **Engine 0.18.19**: Outlook Classic drops a gradient or image set with
  `background-image` in a `<style>` block too, so a gradient button no longer
  gets a coloured box there (real Word paints none).

## 0.13.16 - 2026-11-06

### Changed

- **Engine 0.18.18**: a gradient button no longer gets a made-up solid fill in
  Outlook Classic (real Word paints none), and Yahoo Mail web ignores
  `box-sizing`, so a full-width padded button overflows there as it really does.

## 0.13.15 - 2026-11-06

### Changed

- **Engine 0.18.17**: fewer false overflow warnings. An image in a
  zero-width (hidden) container is no longer flagged, and a long unbroken
  string is reported as a note rather than a horizontal-scroll warning.

## 0.13.14 - 2026-11-05

### Changed

- **Engine 0.18.16**: more Outlook Classic layout measured against Word. Line
  heights follow the text when no px `line-height` is set, links keep their
  block's line, a block's last `<br>` and a link's empty lines behave as in
  Outlook, nested lists sit tight, and Arial Black headings get their real
  spacing.

## 0.13.13 - 2026-11-05

### Changed

- **Engine 0.18.15**: Outlook Classic's layout and dark mode measured against
  Word. Table margins, row padding, cell widths, line spacing, Gill Sans MT,
  Office's cloud fonts and `width:auto` VML buttons now come out as Outlook
  draws them, and dark mode uses Outlook Classic's measured colours.

## 0.13.12 - 2026-11-04

### Changed

- **Engine 0.18.14**: Outlook Classic reads version conditions, so a block in
  `[if lt mso 16]` (Outlook 2013 and older) is no longer drawn next to its
  `[if gte mso 16]` counterpart.

## 0.13.11 - 2026-11-04

### Changed

- **Engine 0.18.13**: an image no inbox can load (relative path, `file:`,
  localhost, empty `src`) is an error in every client and lowers the score;
  bare email addresses become links in the clients that link them; Outlook for
  Mac has a measured dark mode.

## 0.13.10 - 2026-11-03

### Changed

- **Engine 0.18.12**: Proton Mail collapses `&nbsp;`-only spacers, as the real client
  draws them; Yahoo Mail web drops `radial-gradient` so the element shows its
  `background-color`; untouched inline styles are no longer re-serialised.

## 0.13.9 - 2026-11-03

### Changed

- **Engine 0.18.11**: the Outlook for Mac simulation loads no web fonts (a font
  `<link>`, `@import` or `@font-face`), as the real app does, so headlines wrap where
  they do in the inbox instead of in the web font.

## 0.13.8 - 2026-11-03

### Changed

- **Engine 0.18.10**: the Outlook Classic simulation draws a `display:none` label inside
  a `<v:textbox>`, as Word does, so a VML button (the Brevo pattern) keeps its label
  instead of rendering empty.

## 0.13.7 - 2026-11-02

### Changed

- **Engine 0.18.9**: a new `vml-pixels-per-inch` warning flags a full email that uses
  VML without declaring `<o:PixelsPerInch>96</o:PixelsPerInch>`. At 125% display
  scaling Outlook Classic keeps VML at its pixel size while text grows, so a button
  can lose part of its label.

## 0.13.6 - 2026-11-02

### Changed

- **Engine 0.18.8**: Outlook Classic layout is measured on a current Microsoft 365
  build: Aptos as the default font, list indents and gaps, merged paragraph borders,
  bordered links, table margins and `hr` height. Some Outlook Classic findings and
  previews change.

## 0.13.5 - 2026-10-31

### Changed

- **Engine 0.18.7**: Gmail Android dark mode runs the WebView's own rule. Mid-tone
  text now gets darker, as it does in the app, so some new contrast findings appear
  and a false warning on light greys goes away.

## 0.13.4 - 2026-10-31

### Changed

- **Engine 0.18.6**: Outlook Classic is modelled on today's build. `display:none`
  hides a div, span or table, `[if true]` conditionals are read like `[if mso]`,
  a decimal image `width` is honoured, and a three-digit `bgcolor` paints nothing.
  Some Outlook Classic findings change.

## 0.13.3 - 2026-10-31

### Changed

- The CLI ships as one bundled package with no dependencies, so a cold
  `npx @emailens/cli` fetches one file: 1.2 MB instead of 50 packages
  (36 MB installed). A fresh install went from about 30 s to 5-6 s on the
  same connection. Lint output is unchanged, checked on 239 emails.
- `fix` works as before under npx: the Anthropic SDK is bundled, in a part
  only `fix` loads.
- `playwright-core` is an optional peer dependency: npm no longer installs it
  for every run. It is only used by `export --screenshots`, which needs your
  own Browserless (`BROWSERLESS_URL`); without it the command says how to add
  it, including under npx: `npx -p @emailens/cli -p playwright-core emailens ...`.
- `@emailens/cli/test` carries its own types, without needing the engine
  installed.

## 0.13.2 - 2026-10-30

### Fixed

- A style-survival, size or VML finding was printed twice, the second time
  without a line, and counted twice toward the error total and the exit code.
- A client that breaks one property through two selectors was named twice
  (`outlook-windows-legacy,outlook-windows-legacy`), which also inflated `+N`.
- Within a severity, findings follow the document; ones with no line come last.

## 0.13.1 - 2026-10-30

### Fixed

- A dark-mode, mobile or accessibility finding with no line (common on React
  Email and MJML sources) now names the element the engine reported, instead
  of printing only "Low contrast ratio 2.1:1".

### Added

- `examples/react-email`: a welcome email and a vitest test using
  `expectEmailToPass`, run in CI against the current build.

### Changed

- `@emailens/engine` ^0.18.4: Gmail Android dark mode modelled from the real
  app (no more false dark-mode errors on ordinary emails), and a Gmail
  wrapper rule such as `u + #body a { color: inherit !important }` that
  restyles your buttons is now an error.

## 0.13.0 - 2026-10-30

### Added

- `lint --reporter github` also prints GitHub Actions annotations, so each
  finding shows on its line in the pull request. Not with `--json`.
- `@emailens/cli/test`: `expectEmailToPass(html)` runs the `lint` checks as a
  test assertion and throws with every failing finding and its line. Reads
  `.emailensrc`; works in Vitest, Jest and bun:test.
- `skills/emailens/SKILL.md`, an agent skill: build the email, lint the HTML,
  fix every error before calling the work done.

### Changed

- **Engine 0.18.3**: Yahoo Mail web removes a form's `action` and
  `formaction`, so a form sent to Yahoo is now an error that says to link to a
  landing page instead.

## 0.12.0 - 2026-10-29

### Changed

- **Engine 0.18.0**: Yahoo web and AOL drop a whole `<style>` block when
  an `@media` query is a comma-separated list, and Yahoo ignores
  `background-size` (both warned); Outlook Classic VML buttons get their
  real corner radius, and a web font without `mso-font-alt` falls to the
  next font. Some scores change where these apply.

## 0.11.0 - 2026-10-28

### Changed

- **Engine 0.17.0**: a plain `display:none` preheader is no longer a spam
  error; new warnings for Gmail on iPhone inverting dark backgrounds, CSS
  nesting (Tailwind v4 output) and rem units (Outlook Classic, Yahoo, AOL).
  Some scores go down where those apply.
- **`lint` prints its hosted line only when the check fails**, after the
  results: "See it rendered in Gmail, Outlook and Apple Mail, no signup", to
  app.emailens.dev/try, which needs no account. A clean run, or warnings that
  do not fail the build, print no link. Before, every run ended with one, and
  the failure line pointed at a marketing page.
- **`lint --quiet` (`-q`)** drops that line, as `--quiet` drops decorations in
  the other commands. `--json` never had it.
- README: a real output sample first, then install, one command, and how this
  differs from caniemail and React Email's checker.

## 0.10.0 - 2026-10-23

### Changed

- **Engine 0.16.7** (was 0.15.0). Findings a client falls back from safely
  are info, not warnings: responsive and dark-mode `@media`, `<style>`, and a
  `border-radius` Outlook Classic draws square. `lint` stops telling you to
  delete them, which coding agents did to get a clean run, and a build with
  `--fail-on-warning` stops failing on them. Also from the engine: a body
  background repeated on the wrapper is no longer reported lost, and the
  Outlook Classic preview matches real Outlook 2016 and 2019.
- **`lint` lists errors and warnings, and counts info.** On an agent-written
  email the terminal output went from 5,633 to 1,211 characters, with its two
  warnings no longer among 17 infos. `--info` lists them all. Exit codes do
  not change: info never failed a build.
- **`--json` is one line** for `lint`, `audit`, `analyze`, `preview`, `fix` and
  `clients`: its reader is a program or an agent. The shape does not change,
  and `lint --json` still carries every finding, info included. `export`
  still writes indented JSON, for people.

### Added

- **One line to the hosted next step** after `lint`: real devices when it
  found errors, the test inbox when it did not.

## 0.9.0 - 2026-10-17

### Added

- **`emailens inbox wait`**, the CI step for what your app actually sends.
  Your pipeline makes your app send a real email to your Emailens test inbox;
  this waits for it and fails when it is no longer the email you checked, or
  changed since it last arrived (a link moved to staging, an emptied
  variable, signing that stopped passing). Per-send codes, tokens and
  tracking ids are not changes. Needs `EMAILENS_API_KEY`. Exit codes: 0 pass,
  1 changed, 2 nothing arrived or Emailens unreachable.

## 0.8.0 - 2026-10-17

### Changed

- **Engine 0.15.0** (was 0.14.2). `emailens fix` sends the engine's AI fix
  system prompt, which now carries the Outlook Classic rules: bulletproof
  buttons, VML picture fills, corner cells for a card that holds VML (a shape
  around it hides the buttons and pictures inside), arcsize over half the
  shorter side, a fixed 600px wrapper, padding on cells, `<wbr>` for long URLs
  and an `mso-hide` preheader. `analyze` gives element-level advice: a rounded
  button, picture and card get different fixes.
- **Fewer false findings on React Email**: its preheader and its button's
  Outlook spacers no longer cost Outlook Classic points, and `<wbr>` is no
  longer a warning. New Outlook is no longer reported for `border-radius`,
  which it draws, so `-c outlook-windows` stops failing a CI gate on it.

## 0.7.1 - 2026-09-28

### Changed

- **The headline is the worst client.** The terminal, the HTML report, and
  `--json` `overallScore` were the mean of 21 clients, which hid a single
  failure. They are now the lowest score.
- **Requires engine >=0.14.2.** A loss a fallback still covers no longer moves
  the number, and the fix prompt names which Outlook that fallback clears.

## 0.7.0 - 2026-09-22

### Added

- **Client targeting in `audit` and `lint`.** Engine 0.13.0 detects HowToTarget
  hacks (Gmail `u + .body`, MSO conditionals, wrap-body clients) and treats
  them as a targeting report, not as CSS-hack scores. `audit` prints detected
  count and policy warnings. `lint` emits each flagged hack under `targeting`.
  Both accept `--skip targeting` and `--targeting-policy progressive|strict|lenient`
  (default progressive: suppress false-positive compatibility warnings inside
  targeted scopes; only flag deprecated or dangerous hacks).

### Changed

- **Requires engine >=0.13.0.** Caret `^0.12.x` does not install 0.13. Analyze,
  preview, export and fix pass the same targeting policy into scoring.

## 0.6.0 - 2026-09-03

### Added

- **Style Survival in `audit` and `lint`.** Engine 0.12.1 added rules for CSS a
  client parses correctly and then discards: a stylesheet past Gmail's 16 KB
  ceiling, every rule after a `}}`, a `rgb(0 0 0)` that costs the whole block.
  `audit` shows the count in red, like VML and for the same reason: these are
  not degraded renders, they are stylesheets that are gone. `lint` emits each
  issue under a `styleSurvival` category with the affected clients appended,
  because "Gmail drops this block" is the finding and the message alone does
  not carry it. Both accept `--skip styleSurvival`.

  The framework note comes through as the issue detail where the engine has
  one: for an MJML or Maizzle project the CSS came from `mj-style` or a
  Tailwind layer, not from the `<style>` block the rule found.

### Changed

- **Requires engine >=0.12.2.** 0.12.1 narrowed `EmailClient.id`, which broke
  four sites here that key a Set or Map by client id; 0.12.2 reverts that and
  is the first release this can run on. `--failOnWarning` also works again on
  ordinary email: 0.12.0 began grading the `width` and `height` attributes at
  warning severity, which fires on any email that sizes an image, and 0.12.2
  moves them to info.

## 0.5.0 - 2026-08-26

### Added

- **`audit` and `lint` report the three checks a light desktop preview cannot show.** Dark-mode contrast, mobile contrast and design consistency, from `@emailens/engine` 0.11.0. Both commands build their output check by check, so the engine had been computing these for a release without either command saying a word about them.

  Dark mode is two separate failures. Clients that force an inversion disagree with each other, so Gmail Android's partial and Gmail iOS's full inversion are both graded; separately, the email's own `@media (prefers-color-scheme: dark)` block is applied the way Apple Mail, Superhuman and Thunderbird apply it, which is how a dark block that repaints a card without re-colouring the text on it gets found. Mobile contrast grades what a `max-width` block restyles. Design consistency reports colours that differ by value but not to a reader, and runaway counts of type sizes, typefaces and corner radii.

  All three take the engine's own names in `--skip` and in `.emailensrc`: `darkContrast`, `mobileContrast`, `design`. Contrast findings carry positions, so a CI annotation points at the line.

### Changed

- **`lint` can now exit 1 on an email that passed before.** Contrast findings are errors, because text at 1:1 is invisible rather than untidy, and `lint` exits 1 on any error. That is the point of shipping them here: a dark-mode failure is exactly the kind of thing nobody sees before it goes out, and CI is the only place it gets caught.

  If that lands on a pipeline mid-sprint, `--skip darkContrast` or a `rules` entry in `.emailensrc` demotes it while the email gets fixed. Neither is the right end state, and both beat a red build nobody asked for today.

- **Every diagnostic message is reworded.** `@emailens/engine` 0.11.0 replaced the em dashes in its messages with grammatical punctuation, and both commands print those messages verbatim. Rule ids, severities and counts are unchanged, but anything matching on message text needs regenerating.

- **Contrast findings move.** The same release grades contrast against a resolved CSS cascade rather than inline styles, so the `accessibility` check loses false positives where a background was previously unreadable and gains real findings where a stylesheet rule was previously unread.

## 0.4.3 - 2026-08-23

### Added

- **`.emailensrc`, the project file the VS Code extension already reads.** At the repo root, or as an `emailens` key in `package.json`. `lint` now reads `skip` and `rules` from it, so the editor and CI stop disagreeing: a rule demoted in the Problems panel that still fails the build is the worst of both, because one says it does not matter and the other says it does.

- **`rules`: severity per rule.** Keyed by the code `lint` prints, a CSS property (`border-radius`) or a rule id (`insecure-link`), and set to `error`, `warning`, `info` or `off`. Promoting one to `error` makes it exit 1, which is the point of the feature. Without it the only control was `--skip`, so a team that cared about one Outlook property had to keep the entire compatibility check at warning level, and a team that could not fix every `info` today had to switch accessibility off rather than demote a rule.

  A severity that is not one of the four is named on stderr and ignored rather than dropped in silence: a rule someone believes is off but is not is worse than no setting at all. Those warnings go to stderr, so `lint --json | jq` stays parseable. A malformed file is linted without rather than being fatal.

  A command-line flag wins over the file, because it is an explicit choice for one invocation. In the editor it is the other way round: the repo's file wins over personal settings, because those are ambient.

  `clients` in the file is read by the extension and not yet by `lint`, which has no client filter. Tracked separately.

  A patch, not a minor: nothing an existing invocation does changes. `lint` reads a file it did not read before, and only where one exists, and where one does, it was written to say exactly this. A command-line flag still wins, so no pipeline's behaviour moves without someone adding a file that asks it to.

## 0.4.2: never published

Superseded by 0.4.3 before it reached npm, which goes straight from 0.4.1 to 0.4.3. Everything below is in 0.4.3; the entry stays because the change it describes is real and someone comparing 0.4.1 to 0.4.3 needs to see it.

### Changed

- **A position now points at the declaration, not the whole `style="…"` attribute.** `border-radius (2:8)` becomes `border-radius (2:15)`: the column of `border-radius:8px` inside the attribute rather than the column of `style=`. Same for `loc` and `locs` in `--json`. Comes from `@emailens/engine` 0.10.3, and the dependency is pinned there because these positions are what the suite asserts.

  Worth knowing if you were already on 0.4.1: its range was `^0.10.2`, so anyone installing it after the engine's release already got this. This release is the version that tests against it.

## 0.4.1 - 2026-08-23

### Added

- **`file:line:col` on every issue that has one.** `lint` prints the position ahead of the rule, so an editor's terminal link or an `awk` pipeline can jump straight to the character that caused it, and `--json` carries `loc`, `locs` and `locsTruncated` for a tool to read. Where one property breaks in several places the first is shown with `+N more`: `+N+ more` when the engine capped the list. The column is only reserved when the file has positions to put in it, so nothing shifts for output that has none.

- **Positions are asked for only when they would mean something.** JSX, MJML and Maizzle are compiled before analysis, so a line number would point into generated output rather than the file you wrote. For those formats no positions are requested and none are printed. A position that looks authoritative and is wrong is worse than no position.

### Changed

- **Requires `@emailens/engine` 0.10.2**, which is where the positions come from, and which also made partial-support warnings value-aware for eight more properties. Expect **fewer `info` lines**: `font-size: 14px`, `display: block`, `background: #ffffff` and `text-align: center` no longer report, because no client renders them differently. Errors and warnings are unchanged, and so is every exit code: `info` has never affected them.

- **The per-line client roster shrinks with it.** A line that read `display … +51` now reads `display … +15`, naming the clients the value actually breaks in.

### Notes

Releases before 0.4.1 predate this file; see the commit history.
