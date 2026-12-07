# Static Landing Pages

Plain HTML and CSS. No framework and no build-time processing. The pages use the same design as
the apply.gehu.ac.in page (`D:\CP\gehuapply`): navy and gold, Sora and Inter fonts, and
WebP images in several widths.

## Structure

```text
lp/
  admissions/
    index.html        landing page (enquiry form, GTM, Meta Pixel)
    thankyou.html     page shown after the form is submitted
    assets/
      css/style.css   all styles (copy of gehuapply's style.css)
      fonts/          Sora (headings), Inter (body)
      brand/          logos
      img/            hero/ about/ why/ academics/ placements/ campus/ life/ …
```

All asset paths are absolute (`/lp/admissions/assets/...`), so the page works both at
`/lp/admissions` and at `/lp/admissions/`.

## Tracking and form (do not change without the marketing team)

- Google Tag Manager `GTM-MTTTBJ88`: `<head>` and `<noscript>` after `<body>`, on both pages.
- Meta Pixel `622050542066962` (PageView): `<head>` of `index.html`.
- NoPaperForms widget `data-w="65df02c4b2c3c93984446788c119c245"`, loader
  `https://widgets.in4.nopaperforms.com/emwgts.js`.
- The form height is `--form-h` in `style.css` (580px) and must match `data-height` on `.npf_wgts`.
  On localhost the widget is replaced by an empty card of the same size.

## Images

Images are WebP files named `<name>-<width>.webp` and served with `srcset`. Most are
480–1000px wide and under 100 KB. New campus photos come from the GEHU Media Cell SharePoint
library (Dehradun, Bhimtal and Haldwani folders). They were converted from 2560px previews.
Photos of Graphic Era (Deemed to be University) or GEIMS buildings are not used.

When you add an image, make the same widths as its neighbours. Keep the `width`/`height`
attributes equal to the largest file, so the layout does not shift while images load.

**Cache busting:** both pages load `assets/css/style.css?v=N`. Increase `N` in both files
whenever the stylesheet changes.

## Adding a landing page

Copy `lp/admissions` to a new folder (e.g. `lp/commerce`). Then replace `/lp/admissions/` with
the new path in both HTML files and change the content.

## Commands

```sh
npm run dev       # serve the project root at http://127.0.0.1:4321/lp/admissions/
npm run build     # copy lp/ to dist/lp
npm run preview   # serve dist/
```

`public/` is an older copy of the previous design and is not part of the build.
