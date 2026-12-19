# Display localization

Chinese course data remains the canonical model, story and ledger input. These JSON dictionaries map exact Chinese text to authored English for display. Do not translate internal account IDs, metric keys, answer indices or financial postings.

`src/english.js` resolves exact text, interpolated phrases and composed labels. `scripts/localize-templates.mjs` applies `$display` only to Vue text and presentation attributes. Formula rendering and story playback translate the full text before KaTeX or the typewriter runs.

- Keep `{0}` numeric interpolation slots and `{{p:key}}` / `{{m:key}}` model placeholders unchanged. Numeric model substitution runs before display translation.
- Add complete sentences or complete dynamic patterns, rather than replacing individual Chinese characters.
- `existing.en.json` reuses authored bilingual content already in the source. The other files contain course and interface translations; `runtime.en.json` covers derived labels and raw LaTeX strings.
- Run `node scripts/extract-locale.mjs outputs/localization` to refresh an inventory. `String.raw` formulas retain their literal backslashes.
- Run `node --test src/english.test.js src/workbenchTheory.test.js` for placeholder, story playback and formula checks. The browser audit also checks computed states, translated attributes, quizzes and dialogs. Its Playwright path is configurable through `ECONLAB_PLAYWRIGHT_PATH`; the default is the local Codex runtime.

Generated audit outputs are ignored by Git. Public course content, numbers and logic must remain identical when switching language. User-authored text is retained as written. AI requests use the current language; generated responses in the wrong language are rejected, and AI history is shown in its original language's view.
