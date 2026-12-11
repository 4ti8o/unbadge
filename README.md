# unbadge

Hide the **Powered by Netlify** badge with one stylesheet or one tiny script.
Zero dependencies. About 1 KB.

Netlify renders the badge inside an isolated iframe, so the badge's own markup
can't be styled. The iframe element itself lives in your page, though, and
hiding the host element hides the whole badge. That is all this does.

> [!WARNING]
> **Use the official switch first.** The badge is controlled per project under
> **Project configuration → General → Powered by Netlify badge**, and on some
> plans that setting is locked. Badge removal is a condition of some Netlify
> plans, so hiding it by other means may conflict with Netlify's terms. These
> selectors are undocumented and can change at any time. Use at your own risk.

## Usage

### 1. Stylesheet (recommended)

Copy `unbadge.css` into your site and link it on every page:

```html
<link rel="stylesheet" href="/unbadge.css" />
```

Or load it from a CDN:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/4ti8o/unbadge@1/unbadge.css" />
```

### 2. Script tag

The script injects the same CSS and exposes a small API:

```html
<script src="https://cdn.jsdelivr.net/gh/4ti8o/unbadge@1/unbadge.js"></script>
<script>
  unbadge.hide();  // default: runs automatically
  unbadge.show();  // remove the injected style
</script>
```

### 3. npm

```bash
npm install github:4ti8o/unbadge
```

```js
// side-effect import: hides the badge automatically
import 'unbadge';

// or control it explicitly
import unbadge from 'unbadge';
unbadge.hide();
```

CommonJS works too:

```js
const unbadge = require('unbadge');
unbadge.hide();
```

### 4. Netlify snippet injection

To apply it to an existing project without touching the source, add this to
**Project configuration → Build & deploy → Post processing → Snippet injection**
(one snippet for the head):

```html
<style>
  #nl-badge-frame { display: none !important; }
</style>
```

You can paste the contents of `unbadge.css` instead if you want the full set of
selectors.

## API

| Method | Description |
| --- | --- |
| `unbadge.hide()` | Inject the hiding stylesheet (idempotent). Returns `true`. |
| `unbadge.show()` | Remove the injected stylesheet. |
| `unbadge.selector` | The CSS selector list being hidden. |
| `unbadge.styleId` | `id` of the injected `<style>` element (`unbadge-style`). |

## What gets hidden

```
#nl-badge-frame
#nl-badge
#netlify-badge
.netlify-badge
[data-netlify-badge]
[id^="nl-badge"]
iframe[src*="netlify.com/badge"]
iframe[src*="netlify-badge"]
iframe[src*="app.netlify.com/badge"]
```

If Netlify changes the badge element, add the new selector to `unbadge.css` and
send a pull request.

## License

MIT
