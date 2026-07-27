# ionic-framework issue #30240: aria-hidden blocked on focused element when opening split-pane menu

Minimal repro for https://github.com/ionic-team/ionic-framework/issues/30240.

## Bug

When `IonSplitPane` + `IonMenu` (`type="overlay"`) + `IonRouterOutlet` are used
(the standard side-menu layout) and the viewport is narrow enough that the
menu collapses to an overlay, clicking the `IonMenuButton` to open the menu
triggers Chrome/Edge's:

```
Blocked aria-hidden on an element because its descendant retained focus.
The focus must not be hidden from assistive technology users. Avoid using
aria-hidden on a focused element or its ancestor. Consider using the inert
attribute instead, which will also prevent focus.
Element with focus: <button.button-native>
Ancestor with aria-hidden: <ion-router-outlet ... aria-hidden="true">
```

This is a race, not a persistent state: clicking a native `<button>` gives it
focus. `IonMenuButton`'s internal `button.button-native` lives inside the
`ion-router-outlet` (it's part of the page's toolbar). The instant the menu
opens, Ionic sets `aria-hidden="true"` on the outlet — but the just-clicked
menu button is still focused at that moment, so the outlet is hiding its own
focused descendant. Focus is moved away shortly after (onto `ion-menu`), but
the browser has already flagged the violation.

## Versions

- `@ionic/react`: `8.7.3`
- `@ionic/core` (resolved transitively): `8.7.3`
- `react` / `react-dom`: `19.0.0`

These match the versions used in the project where this was first observed.

## Setup

```sh
npm install
npm run dev
```

Open the printed local URL in a Chromium-based browser (Chrome/Edge) with
devtools console open.

## Reproduction steps

1. Load the app (`/`).
2. Resize the browser window to a narrow/mobile width (or open devtools'
   device toolbar and pick a mobile device) — the split-pane's default
   breakpoint is 768px, below which the menu collapses to an overlay and the
   menu button becomes visible in the toolbar.
3. Click the menu button in the top-left of the toolbar to open the side
   menu.
4. Check the browser console.

## Expected behavior

No accessibility warning. Ionic should blur the focused menu button (or
move focus into the menu) *before* marking the main content as
`aria-hidden`, not after.

## Actual behavior

The console logs the "Blocked aria-hidden on an element because its
descendant retained focus" warning, pointing at the `ion-router-outlet`
(main content) as the `aria-hidden` ancestor and the just-clicked menu
button (`button.button-native`, inside `ion-menu-button`) as the
retained-focus descendant.

Confirmed programmatically (via a `MutationObserver` on the outlet's
`aria-hidden` attribute, capturing `document.activeElement` at the instant
it flips to `"true"`): at that moment `document.activeElement` is the
`ion-menu-button` host element, whose shadow root's active element is
`button.button-native`, and it is still contained within the
(now-`aria-hidden`) `ion-router-outlet`.

## Root cause (suspected)

`IonSplitPane`/`IonMenu` toggles `aria-hidden` on the sibling
`ion-router-outlet` when the overlay menu opens, but this happens before the
focus that triggered the open (the menu button click) has been moved
elsewhere.
