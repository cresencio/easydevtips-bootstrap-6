# easydevtips: Bootstrap 6

Build your first responsive page with plain HTML, CSS, and JavaScript. Follow the series on the [easydevtips YouTube channel](https://www.youtube.com/@easydevtips).

**This series uses Bootstrap 6.0.0-alpha.1, a prerelease.** Alpha features and class names may change before the stable release. Keep the pinned version while following this lesson so your results match the examples.

## Before you begin

- A little familiarity with HTML tags, links, and saving files.
- VS Code and a current browser such as Edge, Chrome, Firefox, or Safari.
- An internet connection to load Bootstrap from the CDN.
- A local preview server; the VS Code instructions below are one option.

There is no npm, Parcel, Sass, or build step. Git is useful for saving your progress but is not needed to preview a page. Copilot is entirely optional: all source files and manual lesson steps are included, so you can follow along without an AI assistant.

## Preview in VS Code

1. Choose **File > Open Folder** and open `easydevtips-bootstrap-6`.
2. Use Microsoft's **Live Preview** extension if you already have it. If you want to use this option and do not have it, install **Live Preview** by **Microsoft** (`ms-vscode.live-server`) from VS Code's Extensions view. See the [official Live Preview instructions](https://github.com/microsoft/vscode-livepreview).
3. In the Explorer, right-click `lessons/01-first-page/finish/index.html` and choose **Show Preview**. Alternatively, open that file and run **Live Preview: Show Preview** from the Command Palette (`Ctrl+Shift+P` on Windows).
4. Edit a file and save it. Live Preview refreshes the page. For browser developer tools and mobile testing, use **Live Preview: Show Preview (External Browser)**.

Preview `lessons/01-first-page/start/index.html` to work through Lesson 01, or `starter/index.html` for a small starting point of your own. To continue with the merged responsive-navigation lesson, preview `lessons/02-mobile-navigation/start/index.html` and follow the Lesson 02 steps below. Each lesson folder has its own HTML, CSS, and JavaScript files; it does not depend on another example folder.

If Python is **already installed**, you can instead open VS Code's terminal at this repository's root and run:

```text
python -m http.server 5500 --bind 127.0.0.1
```

Then open <http://127.0.0.1:5500/lessons/01-first-page/finish/> in your browser. Stop the server with `Ctrl+C`. This is a local preview server, not a build step.

Double-clicking an `index.html` file may also work, but use an HTTP preview if the browser blocks scripts opened through `file://`. Bootstrap 6's JavaScript is loaded as an ES module.

## Files

```text
easydevtips-bootstrap-6/
|-- README.md
|-- .gitignore
|-- starter/
|   |-- index.html
|   |-- styles.css
|   `-- main.js
`-- lessons/
    |-- 03-responsive-pricing/ (start/ and finish/)
    |-- 02-mobile-navigation/ (start/ and finish/)
    `-- 01-first-page/
        |-- start/
        |   |-- index.html
        |   |-- styles.css
        |   `-- main.js
        `-- finish/
            |-- index.html
            |-- styles.css
            `-- main.js
```

`index.html` holds the page structure, `styles.css` holds your custom styles, and `main.js` holds your own JavaScript. Bootstrap's CSS loads before `styles.css`, so your custom styles can override its defaults.

## Lesson index

| Lesson | What you will build | Files |
| --- | --- | --- |
| 01: First page | A responsive learning page with navigation, a hero, cards, an alpha notice, a collapsible practice tip, and a practice button | [Start](lessons/01-first-page/start/index.html) · [Finish](lessons/01-first-page/finish/index.html) |
| 02: Responsive navigation | Add a mobile menu to the existing page without hiding desktop links | [Start](lessons/02-mobile-navigation/start/index.html) · [Finish](lessons/02-mobile-navigation/finish/index.html) |
| 03: Responsive pricing cards | Compare sample plans with uneven content and aligned labels | [Start](lessons/03-responsive-pricing/start/index.html) · [Finish](lessons/03-responsive-pricing/finish/index.html) · [Lesson steps](lessons/03-responsive-pricing/README.md) |

The [starter page](starter/index.html) is a reusable beginning. Video links will be added when available; visit the [channel](https://www.youtube.com/@easydevtips) for the series.

## Work through lesson 01

Open the three files in `lessons/01-first-page/start/` and preview the page. The numbered steps below match the starter HTML comments and the JavaScript exercise. Work through them in order; you do not need Copilot.

1. **Header and navigation:** Add the brand link and simple navigation using the finished example's flex classes. Keep the links visible at small widths.
2. **Hero and alpha notice:** Replace the initial greeting with the hero, one page heading, and the practice link. Add the alpha notice using the alert component.
3. **Responsive cards:** Create a container row with three cards in columns using `col-12 md:col-4`. Preview at 767px and 768px to see the breakpoint.
4. **Bootstrap interaction:** Add the button and collapse panel for a practice tip. Match `data-bs-target` and `aria-controls` to the panel's `id`; start with `aria-expanded="false"`.
5. **Your own JavaScript:** Add `#complete-practice` and `#practice-status` to the HTML. Follow Step 5 in `main.js` to change the status text when the button is clicked. Use `role="status"` on the message.
6. **Finish and compare:** Add the footer and the small custom styles from the finished page. Compare all three files with `finish/`, then run the checks below.

### Caption-only demo: one clear result per step

Use the completed page as the opening shot, then switch back to the starter. Record these six small edits in sequence. The captions explain why the change matters, not every line of code.

| Step | On-screen caption | Show the result |
| --- | --- | --- |
| 1 | Keep navigation simple: let links wrap instead of hiding them. | Resize from desktop to 320px. Both links remain reachable; no horizontal scrolling. |
| 2 | A page needs one clear heading and a next action. | Click the hero link to move to the practice section after it exists. Show the alpha notice. |
| 3 | Mobile first: 12 columns on small screens, 4 at medium and up. | Drag from 767px to 768px. Three stacked cards change to three across. |
| 4 | Bootstrap handles the interaction when the target matches the panel. | Open and close the tip with the keyboard; show the changing `aria-expanded` state. |
| 5 | This is our JavaScript, not Bootstrap's collapse behavior. | Click Mark practice complete. Only the status message changes; refresh resets the exercise. |
| 6 | Check the page as a reader, not just as a coder. | Show the finished view, Tab through controls, and check Console and Network. |

If a check fails while recording, stop and investigate the mismatch; don't hide it with a cut. The goal is a usable responsive first page, not more components.

These are Bootstrap **6** examples. Bootstrap 5 tutorials use some different class names; for example, this lesson uses `md:col-4` rather than `col-md-4`.

## Work through lesson 02: responsive navigation

Continue the same page from Lesson 01. Open `lessons/02-mobile-navigation/start/`, preview the page, and update just the header, styles, and small enhancement in `main.js`. No package installs or additional dependencies.

1. Keep the brand and original links. Add a native **Menu** button and put the navigation inside a separate panel with its own ID.
2. Wire the button to that panel with Bootstrap collapse. Match `data-bs-target` and `aria-controls`; remember that the practice tip has a different target.
3. Make the panel a full-width row below 768px; use the medium breakpoint to show links directly and hide the menu button on wider screens.
4. Enable the collapsed mobile menu only once the pinned Bootstrap module loads and the collapse stylesheet works. If either asset fails, the links remain visible. Compare the finished files.

| Shot | On-screen caption | Show the result |
| --- | --- | --- |
| 1 | Start with the page we already built. | Resize the original header from desktop to 320px. |
| 2 | Use one button and one matching panel. | At 320px, open with Enter, close with Space; show `aria-expanded`. |
| 3 | Don't hide a desktop menu. | Resize 767px to 768px and back; check both menu and links. |
| 4 | A useful page should survive a missing script. | Block the JavaScript bundle and CSS separately, reloading each time; the links remain visible and Menu stays hidden. Restore both and check the practice tip separately. |

Before recording, test 320px, 767px and 768px in the browser. Confirm both links can be reached when the mobile menu is open, closed links are not tab stops, the desktop toggle is not a tab stop, focus is visible (focus a link on desktop and narrow to mobile with the menu closed; focus should move to Menu), the practice tip remains independent, and the page has no horizontal scrolling. This lesson adds one interaction; it does not redesign the page.

## Check your page

- Open your browser's developer tools and use responsive mode at **320px** wide, then a desktop width such as **1280px**. Text and navigation should fit without horizontal scrolling; the cards should stack on mobile and sit side by side on desktop.
- Use only the keyboard. Press `Tab` and `Shift+Tab` to visit links and buttons, and check that focus is visible. Use `Enter` for links and `Enter` or `Space` for buttons.
- Open and close the practice tip. Check that its content appears and that the button's `aria-expanded` value changes in developer tools.
- Activate the practice button and check that the status message changes. Refreshing the page resets this exercise.
- Follow the page links and check the developer tools Console and Network panels for errors or missing CSS/JavaScript. The CDN requires internet access.

## Bootstrap version and sources

The [official Bootstrap 6 CDN quickstart](https://getbootstrap.com/docs/6.0/guides/quickstart/) was checked on **October 10, 2026**, alongside the [Bootstrap 6 alpha announcement](https://blog.getbootstrap.com/2026/10/08/bootstrap-6-alpha/).

All examples pin both assets to **6.0.0-alpha.1**:

- CSS: <https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.1/dist/css/bootstrap.min.css>
- JavaScript bundle: <https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.1/dist/js/bootstrap.bundle.min.js>

The HTML follows the quickstart's `type="module"` JavaScript loading and includes its integrity hashes and `crossorigin="anonymous"` attributes. The bundle includes Bootstrap's dependencies, so there are no separate package installs. When deliberately upgrading, update both asset URLs and their integrity hashes together, then recheck the lesson against that version's documentation.
