# PatientLab illustration style guide

How to create illustrations that look and feel like PatientLab: calm, clinical, reassuring and clear.

**Primary reference:** the homepage hero, `assets/hero.webp`. When in doubt, match it.

`assets/hero.svg` is an old wrapper around the same artwork, kept only as a backup. Don't use it as a source file.

---

## 1. Visual direction

PatientLab uses two illustration styles. They share one palette and one set of shapes, so they feel like a single family.

| | Flat vector | Detailed editorial |
|---|---|---|
| **Purpose** | Explains one idea | Sets the mood at the start of a page |
| **Look** | Solid fills, even outlines, minimal detail, no gradients | Soft gradients, gentle shading, a pale-blue background shape, a faint shadow underneath |
| **Reference** | The site's line icons, made larger and filled | The homepage hero |
| **Format** | SVG | WebP |
| **Use for** | Diagrams, test-page illustrations, the empty-search message, 404 page | Homepage hero, guide page headers, sharing preview images |

### Where each style goes

Use **a detailed scene to welcome readers into a page, and flat vectors wherever something needs explaining.**

| Location | Style | Subject |
|---|---|---|
| Homepage hero (exists) | Editorial | Microscope, blood tubes, "Lab Test" clipboard |
| Preparation guide: page header (**built**: `scene-preparation.webp`) | Editorial | Clipboard checklist, glass of water, wall clock |
| Results guide: page header (**built**: `scene-results.webp`) | Editorial | A printed report with a magnifier and soft range bars |
| Learn page: page header (**built**: `scene-learn.webp`) | Editorial | A healthcare professional and a patient talking across a desk, with a report between them (no procedure) |
| Sharing preview image (**built**: `social-patientlab.jpg`, not yet linked from pages) | Editorial | Logo, the homepage headline and the hero artwork |
| Preparation guide: Fasting (**built**) | Flat step diagram | Timeline: evening meal, overnight, water allowed, morning test |
| Preparation guide: Midstream urine (**built**) | Flat step diagram | 3 steps: start passing urine into the toilet, collect the middle part, finish and close. Abstract, no anatomy |
| Results guide: Reference intervals (**built**) | Flat wide diagram + mobile version | Bell curve with the reference interval shaded; dots for healthy people, a few outside. No numbers |
| Results guide: Interpreted in context (**built**) | Flat picture set | Symptoms and history, medicines, previous results, other tests |
| Learn page: Rejected samples (**built**) | Flat picture set | Labelling problem, too little blood, damaged or clotted sample |
| Test page header, one per test (**built**: `test-<id>.svg`) | Flat spot | A unique subject per test, e.g. kidneys for U&E, a liver for LFT. Added by the build only when the file exists |
| Explore tests: no matching tests (**built**: `spot-no-results.svg`) | Flat spot | A magnifier over an empty tube rack |

### Step diagrams

A **step diagram** shows a short sequence (2–5 steps) as separate flat pictures, one per step, with the step labels and descriptions in HTML. A CSS layout arranges them in a row on wider screens and a stacked list on mobile. It's the preferred form for any sequence, because:

- labels stay real text that can be resized, translated and read by screen readers;
- one set of markup handles every screen size, so no separate mobile artwork is needed;
- each picture is small, simple and reusable.

Use a single wide diagram (`0 0 720 240`) only when the idea can't be split into steps, such as the reference-interval range bar.

**Reference implementation:** the fasting timeline on the Preparation guide.

- Markup: a `<figure class="timeline">` containing an `<ol class="timeline__steps">` and a `<figcaption>`.
- Styles: the `.timeline` block in `css/style.css`.
- Pictures: `assets/illustrations/diagram-fasting-*.svg`.

Rules:

- Each step is an `<li>` containing the picture (`alt=""`), a label (`<p class="timeline__label">`) and a short description (`<p class="timeline__text">`). The labels aren't headings, so the page's heading order stays the same.
- A picture never carries information that isn't in the step's text.
- From 768px: steps sit in equal columns with 80px pictures, text centred below and a horizontal connecting line. Below 768px: stacked rows with 64px pictures on the left and a vertical connecting line. (768px rather than 640px, because four columns are too narrow for the descriptions at 640px.)
- The connecting line is decorative, in `#B5C4D2`. The list order carries the sequence.
- The caption explains the diagram's limits, for example "Your healthcare provider or laboratory will tell you…".

### Picture sets

A **picture set** uses the step-diagram layout for items that are *not* a sequence, for example the reasons a sample is rejected. Use a `<ul>` instead of an `<ol>` and add the `timeline--set` modifier, which removes the connecting line:

```html
<figure class="timeline timeline--set">
    <ul class="timeline__steps"> … </ul>
    <figcaption> … </figcaption>
</figure>
```

From 768px, steps and sets show as many equal columns as they have items.

### Rules for placement

- **No more than one editorial scene per page**, and never two detailed scenes in the same view.
- **Don't repeat an illustration on different pages.** A smaller, simplified version of a page's own illustration is fine, for example the guide cards on the homepage.
- **Illustrations support the text; they never replace it.** Every page must still make sense if no image loads.
- **Never illustrate:**
  - Abnormal results, diseases, cancer, or viruses shown as threats.
  - A needle going into skin, blood flowing, wounds, or distress.
  - Genital anatomy.
- **Keep as icons, not illustrations:**
  - **Navigation and controls:** the logo mark, Menu button, search magnifier, arrow links and expand/collapse chevrons.
  - **Status and meaning:** the info and caution notice icons, checklist ticks, badges, H/L flags and the A–E report markers.
  - **Homepage cards:** the category card icons and the How PatientLab works icons.

---

## 2. Colour palette

### Core colours (existing site tokens in `css/style.css`)

| Role | Colour | Token | Notes |
|---|---|---|---|
| Main ink and outlines | `#244B70` | `--color-primary` | 9.1:1 on white. The hero's navy (≈ `#1B4770`) matches it |
| Deep shadow ink | `#1B3A57` | `--color-primary-hover` | For the darkest areas. The hero's deepest navy is ≈ `#0F3355` |
| Soft blue fill | `#D8E5F0` | `--color-primary-soft` | Main pale fill in flat vectors |
| Softest blue fill | `#EBF2F8` | `--color-primary-softer` | Background shapes and highlights |
| White | `#FFFFFF` | `--color-surface` | Paper, tubes, highlights |
| Page background | `#F4F7FA` | `--color-bg` | Don't paint it into images; keep backgrounds transparent |
| Neutral text grey | `#303944` | `--color-text` | Rarely needed: fine details, hair, clothing |
| Neutral secondary | `#526170` | `--color-text-muted` | Secondary details |
| Neutral line | `#B5C4D2` | `--color-border-strong` | Faint lines, e.g. ruled lines on a form |

### Supporting colours (sampled from the hero)

These come from the hero artwork itself. They're for illustrations only, not for page text or interface elements.

| Role | Colour | Contrast on white | Use |
|---|---|---|---|
| Mid blue | `#659CCD` | 2.9:1 | Secondary fills: clipboard frames, glass, object bodies |
| Light blue | `#9ABFE2` | 1.9:1 | Gradient steps, soft shadows, secondary shapes |
| Pale sky (background blob) | `#D2E8FA` | 1.3:1 | The soft background shape behind editorial subjects |
| Near white | `#EEF5FC` | n/a | Highlights in editorial scenes |

### Accents: one meaningful accent per illustration

Accents must **mean something**. Use at most one per illustration, plus a second only when a scene genuinely needs it, such as blood in a tube next to a green tick.

| Accent | Colour (from the hero) | Allowed meaning | Notes |
|---|---|---|---|
| Blood red | `#A52635` | Blood, and only where blood is the subject | 7.2:1 on white |
| Teal green | `#239A85` | "Allowed", "done" or "correct" (ticks) | 3.5:1 on white, but only 2.7:1 on soft blue. Put ticks on white or outline them in navy |
| Amber | `#F6B83D` | Caution, waiting, time | Too light to carry meaning alone (1.8:1). Always pair with a navy outline or symbol. In text-like uses, follow the site's caution colours (`#6B4E0E` text, `#ECD9A8` border) |
| Purple | `#8B70D5` | **Decoration only.** It appears on a tube cap in the hero | Don't use in new illustrations (see tube caps below) |

### Tube caps

The test guides say **tube cap colours vary between manufacturers**, so illustrations must not suggest otherwise. In new illustrations:

- Draw caps in navy, mid blue or grey.
- If a specific cap colour is essential, add a caption saying colours vary.

The hero's purple and yellow caps are acceptable because the homepage illustration is decorative.

### Skin tones (people only)

People need natural skin colours, which the core palette doesn't cover. Use only these, and vary them across the set:

| Tone | Colour |
|---|---|
| Light | `#F2D3BD` |
| Medium light | `#D9A47E` |
| Medium deep | `#A8714B` |
| Deep | `#6B4430` |

Hair uses deep navy (`#1B3A57`) or the text grey (`#303944`). Facial features use `#303944`.

### Gradients

- **Flat vectors: no gradients.** Use solid fills only.
- **Editorial scenes:**
  - Soft gradients within one colour family, such as navy to deep navy, or light blue to pale sky.
  - A maximum of 2–3 steps per shape.
  - The lighter side faces the upper left.
  - No rainbow, glossy, metallic or neon effects.
- **Background blob:** one organic, rounded shape in pale sky (`#D2E8FA`) fading towards softest blue (`#EBF2F8`), sitting behind the subject as in the hero.

### Shadows

- **Flat vectors:** no shadows. If something needs to sit on a surface, use a flat soft-blue ellipse.
- **Editorial scenes:**
  - One soft ground shadow: a blurred ellipse in light blue (`#9ABFE2`) at low opacity under the subject.
  - Inner shading uses the darker step of the object's own colour.
  - **Never black or grey drop shadows.**

---

## 3. Illustration construction

### Outlines

| Type | Canvas (viewBox) | Outline | Displayed outline |
|---|---|---|---|
| Test-page illustration | `0 0 160 160` | 3 units | ≈ 1.8–2.3px at 96–120px |
| Step-diagram picture | `0 0 160 160` | 4 units | ≈ 1.6–2px at 64–80px |
| Diagram | `0 0 720 240` (desktop) | 2.5 units | ≈ 2.4px at full column width |
| Empty-search and 404 | `0 0 240 180` | 3 units | ≈ 2–2.5px |
| Editorial scene | n/a | Mostly no outlines; shapes are defined by colour and shading, like the hero | Navy accent lines are allowed for small details |

- Outlines are navy (`#244B70`). Use `stroke-linecap="round"` and `stroke-linejoin="round"`, which matches the site's icons.
- Keep outline thickness the same across a whole illustration.
- Don't scale strokes unevenly. Draw at the canvas size above.

### Corners and shapes

- Use rounded rectangles and soft, organic curves. No sharp corners on objects.
- Corner radius is about **8–12% of the shape's shorter side**, echoing the site's 6px, 12px and 16px card corners.
- Use simple shapes: a tube is a rounded rectangle with a rounded cap, and a cell is a soft circle or disc.
- Organs, such as kidneys, liver and thyroid, are simplified, recognisable silhouettes, not anatomical drawings.

### Detail level

- **Flat vectors:** the fewest shapes that make the subject clear. A good test is to shrink it to 72px: it should still read.
- **Editorial scenes:** moderate detail, like the hero. Clipboards have ruled lines, tubes have labels and microscopes have knobs. Avoid photorealism, fine textures and clutter.
- **No text inside images.** Use abstract lines for writing on forms and labels. The hero's "Lab Test" heading is an accepted exception; don't repeat it.
- **Exception: the sharing preview image** may contain the PatientLab wordmark and an approved headline, set in Inter, because sharing services show it without the page around it. Provide matching text in `og:image:alt`.

### Lighting and composition

- **Light** is soft and even, from the upper left, with highlights on the top and left edges.
- **Views** are front or three-quarter only. No dramatic angles.
- **Editorial composition:**
  - The subject sits **right of centre**, with transparent space on the left, as in the hero. The site's mobile crop relies on this.
  - The background blob sits behind and slightly above the subject.
  - The ground shadow sits under the subject.
- **Flat composition:** centred, with the same inner padding on every canvas of a given type (about 10% of the canvas).
- **Diagrams** read left to right (or top to bottom on mobile), with evenly spaced steps.

---

## 4. People and medical subjects

### Inclusive representation

- Show a range of skin tones, ages, body types, gender presentations and abilities across the illustration set, not only within one image.
- Don't make people stereotypes. Healthcare workers and patients can be any gender or ethnicity.
- Clothing uses the palette's neutral and blue colours. No logos or branded uniforms.
- Religious and cultural dress is welcome and should be drawn respectfully.

### Expressions and body language

- Calm, relaxed and attentive. Neutral or gently positive expressions.
- Patients look comfortable and in control, for example seated with arms relaxed.
- Healthcare workers look attentive and kind.
- No exaggerated smiles, fear, pain or distress.

### Medical subjects

- Show procedures **before or after** the uncomfortable moment, for example with a band around the arm and the area ready. Never show a needle in skin.
- Blood appears only inside tubes or as a simple drop. Never splashes, pools, wounds or flowing blood.
- Urine collection is shown with abstract containers and a simple stream. No anatomy.
- Organs are simplified symbols, never cut-away or internal views.
- Never put a minus, slash or crossed-out symbol next to medicines. At small sizes it reads as "stop taking", which contradicts PatientLab's safety rules.
- Don't show disease, cancer, abnormal cells or "angry" viruses.
- **Clinical review:** any illustration that shows how to prepare or collect a sample is health information. It must go through the same clinical review as the text before release.

---

## 5. Technical specifications

### Formats

| Type | Format | Background |
|---|---|---|
| Test-page illustrations, diagrams, empty-search and 404 | **SVG** | Transparent |
| Editorial scenes (hero, guide headers) | **WebP** (lossy, with transparency, about 90% quality) | Transparent |
| Sharing preview (`og:image`) | **PNG or JPG**, because some sharing services don't show WebP | Solid, using the page background `#F4F7FA` or white |

### Dimensions and file-size budgets

| Type | Canvas / export size | Shape | Displayed size | Budget |
|---|---|---|---|---|
| Homepage hero (existing) | 1200 × 828 | ≈ 1.45:1 | ≈ 520–560px on desktop, up to 24rem on mobile | 72 KB (current) |
| Guide page header scene | 1200 × 800 | 3:2 | Up to the 760px column; ≤ 26rem on mobile | ≤ 100 KB |
| Sharing preview | 1200 × 630 | 1.91:1 | n/a | ≤ 150 KB |
| Step-diagram picture (preferred for sequences) | `0 0 160 160`, on a soft-blue circle (`#D8E5F0`, r = 72) | 1:1 | 80px from 768px, 64px below | ≤ 4 KB each |
| Diagram (non-sequence) | `0 0 720 240` desktop; a stacked mobile version when there are more than 3 steps | 3:1 | Full column width | ≤ 8 KB |
| Test-page illustration | `0 0 160 160` | 1:1 | 96–120px on desktop, 72px on mobile | ≤ 4 KB |
| Empty-search and 404 | `0 0 240 180` | 4:3 | 160–200px | ≤ 6 KB |

### SVG rules

- Always include a `viewBox`. Set the display size in HTML (`width` and `height` attributes) or CSS, not with fixed sizes inside the file.
- Use only the palette colours above. Write colours as hex values, not named colours.
- No embedded images, external links, scripts or web fonts inside SVG files.
- Remove editor metadata, hidden layers and unused definitions before committing.
- Round coordinates to one decimal place to keep files small.

### WebP rules

- Export from a full-resolution master at exactly the canvas size above, with no upscaling.
- Keep the transparent background.
- Check the edges after export for halos or a fringe.

### Files and naming

- Location: `assets/illustrations/`
- Naming: `<type>-<subject>.<ext>`, for example:
  - `scene-preparation.webp`
  - `diagram-fasting-evening-meal.svg` (a step-diagram picture: `diagram-<diagram>-<step>.svg`)
  - `diagram-reference-interval.svg` and `diagram-reference-interval-mobile.svg` (a single wide diagram). Show the two versions with two `<img>` elements (`diagram__image--mobile` and `diagram__image--wide`) that CSS swaps at 640px, not a `<picture>` element: Chrome sometimes picked the wrong `<picture>` source while a page was being sized
  - `test-full-blood-count.svg`
  - `spot-no-results.svg`
- Keep editable master files (such as Figma or Illustrator files) outside the website folder, and record where they're stored.

### Source files for code-drawn illustrations

Illustrations drawn in code keep their editable masters in the repository, in `docs/_illustration-sources/`. The folder name starts with `_` because GitHub Pages builds the site with Jekyll, which doesn't publish files or folders starting with `_`. This keeps the masters out of the live site. **If a `.nojekyll` file is ever added, move the masters outside the published site or exclude them another way.**


- Flat SVGs in `assets/illustrations/` are themselves the source. Edit them directly.
- Editorial scenes: `docs/_illustration-sources/scene-*.svg` (1200 × 800 masters). Export each to WebP at exactly 1200 × 800, keeping transparency, at about 90% quality. Any tool that writes WebP with transparency works; a browser canvas (`toDataURL("image/webp", 0.9)`) is enough.
- Sharing image: `docs/_illustration-sources/social-patientlab.html`. Open it at a 1200 × 630 viewport, take a screenshot, and save it as JPG at about 85% quality.

Masters for illustrations made in other tools (Figma, Illustrator) stay outside the website folder; record where they are.

### Provenance and licensing

- Record where each illustration came from (illustrator, tool or stock source) and its licence or usage rights.
- The hero's embedded image carries content-provenance metadata (C2PA). Confirm its source and rights, and keep the same record for every new illustration.

---

## 6. Accessibility and responsive behaviour

### Alt text

| Image type | Alt text |
|---|---|
| Decorative (hero, guide header scenes, test-page illustrations, empty-search spot) | `alt=""`, so screen readers skip it. The nearby text already carries the meaning |
| Diagram that adds information | A short alt text summarising what it shows, e.g. `alt="Fasting timeline: no food overnight, water allowed, test in the morning"`. Or use a `<figure>` with a visible `<figcaption>` |
| Inline SVG, decorative | `aria-hidden="true" focusable="false"`, matching the site's existing icons |
| Inline SVG, meaningful | `role="img"` with a `<title>` (or `aria-label`) |

- Don't start alt text with "Image of" or "Illustration of".
- Alt text must never add medical information that isn't in the page text.

### Labels in HTML, not in images

- Put diagram labels, step numbers and captions in HTML beneath or beside the image, using Inter and the site's text styles.
- This keeps text resizable, translatable, searchable and readable by screen readers.
- If a label must sit inside an SVG, use real `<text>`, not text converted to shapes.

### Contrast

- Anything that carries meaning in a diagram (outlines, arrows, ticks, step markers) needs at least **3:1** contrast with what's behind it. Use navy `#244B70`, which is 7:1 or higher on every site background.
- Mid blue, light blue, pale sky and amber are below 3:1. Use them only for fills and decoration, never as the only way to show meaning.
- Never rely on colour alone. Pair it with a shape, symbol or label (for example a tick, not just green).

### Dimensions and loading

- Always set `width` and `height` on `<img>`, so the page doesn't jump while images load.
- `loading="lazy"` for every image below the first screen.
- Only the homepage hero uses `fetchpriority="high"`. Header scenes near the top may skip `loading="lazy"`, but shouldn't be high priority.
- `decoding="async"` for all images.

### Desktop and mobile layout

| Type | Desktop (≥ 960px) | Tablet and mobile (< 960px) |
|---|---|---|
| Editorial scene | Beside the text in a two-column layout, like the hero | Between the intro text and the main content, centred, max 24–26rem wide. Use the hero's crop that trims the empty left side |
| Test-page illustration | Beside the page title (from 768px) | Above the title at 72px |
| Step diagram and picture set | From 768px: items in a row, 80px pictures, horizontal connecting line (none for sets) | Below 768px: stacked rows, 64px pictures on the left, vertical connecting line (none for sets) |
| Diagram | Full column width | Full width. Switch to the stacked mobile version if labels or steps become cramped; check at 360px |
| Empty-search spot | Centred above the message | Same, at the smaller end of its size range |

- Use the transparent space inside the artwork, not padding or borders around the image. No frames, borders or background boxes around illustrations.
- Check every new illustration at **360px, 390px, 768px and 1440px** before release.
- Respect reduced-motion settings: illustrations are static. Any future animation must stop when `prefers-reduced-motion: reduce` is set.

---

## Clinical review status

**No illustration has been clinically reviewed yet.** Every illustration that shows a procedure, a result or a body part is health information. It needs the same clinical review as the page text before it's treated as final. Record the reviewer and date here when a review happens.

| Illustration | Files | Status | Points for the reviewer |
|---|---|---|---|
| Fasting timeline | `diagram-fasting-*.svg` | Awaiting clinical review | Step wording; no duration shown |
| Midstream urine steps | `diagram-midstream-*.svg` | Awaiting clinical review | Collection steps; urine drawn in palette blue |
| Reference interval diagram | `diagram-reference-interval*.svg` | Awaiting clinical review | Bell shape is illustrative (not every test is symmetrical, and some use targets); 40 dots at evenly spaced quantiles, one beyond each end of the middle 95% |
| Results in context set | `diagram-context-*.svg` | Awaiting clinical review | The four factors match the page text |
| Rejected samples set | `diagram-rejected-*.svg` | Awaiting clinical review | Labelling, under-filling, clotting and damaged red cells |
| Test page illustrations (10) | `test-*.svg` | Awaiting clinical review | **PSA:** neutral bladder and prostate motif, no gender symbol; check it's respectful. **Hepatitis B:** a magnifier over the liver (a shield was removed because it suggested immunity, which this test doesn't show). **FBC:** cell types. **Fasting glucose:** a laboratory tube, not a finger-prick meter |
| Guide page scenes | `scene-*.webp` | Awaiting editorial review | Not procedures, but check the people and settings |

## 7. Consistency checklist

Use this checklist for every new or changed illustration.

**Purpose and placement**
- [ ] It supports a specific piece of text and doesn't replace it.
- [ ] Its style suits its job: editorial for page entry, flat for explanation.
- [ ] It doesn't repeat an illustration used on another page.
- [ ] It doesn't add a second editorial scene to a page.
- [ ] The page still makes complete sense without it.

**Colour**
- [ ] It uses only the core, supporting and accent colours in this guide.
- [ ] At most one meaningful accent, used for its approved meaning only.
- [ ] Tube caps are neutral, or the image has a "colours vary" caption.
- [ ] Flat vectors have no gradients or shadows. Editorial gradients stay within one colour family.
- [ ] Meaningful parts have at least 3:1 contrast, and colour isn't the only signal.

**Construction**
- [ ] It's drawn on the standard canvas for its type.
- [ ] Outline thickness is consistent, navy, with rounded ends and joins.
- [ ] Shapes are rounded, with no sharp corners.
- [ ] Detail suits the type: a flat vector still reads at 72px.
- [ ] Light comes from the upper left. The view is front or three-quarter.
- [ ] Editorial subjects sit right of centre on a transparent background.
- [ ] There's no text inside the image (labels are in HTML).

**People and medical content**
- [ ] It shows inclusive representation across the set.
- [ ] Expressions are calm. There's no distress, pain or fear.
- [ ] No needle in skin, flowing blood, wounds, genital anatomy, disease or threatening viruses.
- [ ] Organs are simplified symbols.
- [ ] Any preparation or collection illustration has passed clinical review.

**Technical**
- [ ] SVG for flat illustrations and diagrams, WebP for editorial scenes, PNG or JPG for sharing images.
- [ ] Background is transparent (except sharing images).
- [ ] It's within its file-size budget.
- [ ] SVGs are clean: a `viewBox`, no metadata, no embedded images or fonts.
- [ ] The file is named `<type>-<subject>.<ext>` and stored in `assets/illustrations/`.
- [ ] The source and licence are recorded.

**Accessibility and layout**
- [ ] Alt text is correct: `alt=""` for decorative images, a short summary for diagrams.
- [ ] `width` and `height` are set, with `loading="lazy"` below the first screen.
- [ ] It's checked at 360px, 390px, 768px and 1440px, with no distortion, cramped labels or unwanted whitespace.
- [ ] It doesn't use borders, padding boxes or frames.
