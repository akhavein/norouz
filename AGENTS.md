# Agent instructions

## Impeccable UI workflow

For UI implementation or review, follow [IMPECCABLE.md](IMPECCABLE.md) and the repository-local `.agents/skills/impeccable/SKILL.md`. Read established product/design context first; use scoped shape, critique and platform-appropriate audit passes. Existing safety, privacy, SEO, editorial, test and deployment rules remain binding. For non-UI work, use conditional guidance rather than creating a UI task.

## User-facing quality and simplification

For a scoped user-facing change, ground the review in the actual product, its intended users and core task; compare relevant professional references without copying their brand. Follow existing project conventions first.

- Remove only redundant copy, misleading ornament and unnecessary steps. Keep essential instructions, status, warnings, confirmation and recovery visible. Use plain, consistent terms and one obvious next action.
- For graphical UI, establish a clear hierarchy, readable type, deliberate spacing and contrast with existing tokens/components. Avoid gratuitous gradients, repetitive cards, arbitrary badges and decorative motion; preserve meaningful identity. Reuse shared components and respect platform conventions. For CLI or chat, prioritize concise output and actionable errors instead.
- Preserve functional and data contracts, current permissions and privacy, and provide accessible labels, keyboard/focus or native/touch operation, reduced motion and legible loading, empty, error and disabled states as relevant.
- Capture the actual baseline before implementation; make small justified changes and review the rendered/client result with the same synthetic inputs at relevant sizes and modes. Run the existing affected functional/accessibility checks; record the evidence, remaining gaps and why the change helps. Source inspection or compilation alone does not establish visual quality.
- Seek owner approval before structural redesign, new design systems, added dependencies or release/deployment. This guidance adds no implementation, publication or production authority.

Project application: Apply this to the actual user-facing surfaces and culturally meaningful Nowruz content; do not erase visual motifs or Persian identity simply to make the screen sparse.

Adapted from [Karan's UI quality audit](https://x.com/itsmeekaran/status/2136545118132011385).

## Persian writing and localization

For Persian-facing copy, localized strings or authored Persian output, use
[Persian Writing v2.1.0](https://github.com/ali2000hos/persian-writing/blob/v2.1.0/SKILL.md) as a reference,
together with its
[writing style](https://github.com/ali2000hos/persian-writing/blob/v2.1.0/references/writing-style.md),
[orthography](https://github.com/ali2000hos/persian-writing/blob/v2.1.0/references/orthography.md),
[localization](https://github.com/ali2000hos/persian-writing/blob/v2.1.0/references/localization.md),
[neutral documentation](https://github.com/ali2000hos/persian-writing/blob/v2.1.0/references/neutral-documentation.md),
[locale](https://github.com/ali2000hos/persian-writing/blob/v2.1.0/references/locale.md) and
[RTL HTML/CSS](https://github.com/ali2000hos/persian-writing/blob/v2.1.0/references/html-css.md) guidance where applicable.
Use the repository's product voice and platform conventions rather than importing example styling or unrelated tooling.

- Write natural Iranian Persian for the audience and format; prefer direct, concrete phrases and consistent terminology. Keep exact source meaning and qualifications instead of adding rhetorical filler.
- Apply Persian ی and ک, appropriate نیم‌فاصله (U+200C), spacing and Persian punctuation in Persian prose. Format dates, numbers, units and amounts for the selected locale; retain Latin technical identifiers, URLs, emails, version numbers, input values and machine-readable fields as required.
- Localize readable text only; preserve translation keys, placeholders, escapes, message formatting, tags, code and API/data contracts. Use RTL direction and logical layout properties where relevant, isolate mixed-direction values, and keep numeric/Latin-only input semantics.
- Verify real client or rendered UI for Persian shaping, readability, text expansion, direction, focus/navigation, and relevant error/empty/loading states. Check localization and functional regressions with representative safe fixtures; distinguish source review from observed rendering and report unverified cases. Do not install or execute upstream scripts without separate scope.

Project application: For Norouz, keep Iranian cultural wording, bilingual parity, time-zone and equinox calculation semantics, year routes, metadata and countdown accuracy. Localize presentation only; use locale-aware Persian display digits and date formatting without corrupting ISO timestamps, URL slugs, exact instants or machine-readable JSON-LD.
