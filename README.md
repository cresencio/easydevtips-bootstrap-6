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

Preview `lessons/01-first-page/start/index.html` to work through the lesson, or `starter/index.html` for a small starting point of your own. Each folder has its own HTML, CSS, and JavaScript files; it does not depend on another example folder.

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

The [starter page](starter/index.html) is a reusable beginning. Video links will be added when available; visit the [channel](https://www.youtube.com/@easydevtips) for the series.

## Work through lesson 01

1. Open the three files in `lessons/01-first-page/start/`. Follow their step comments and preview `index.html` as you work.
2. Add a header and navigation, then a main area with one page heading and a short introduction.
3. Create a Bootstrap container and row. Add three cards in columns using `col-12 md:col-4`: one card per row on small screens and three across from the medium breakpoint.
4. Add an alert that identifies the Bootstrap alpha version. Use Bootstrap 6 button classes such as `btn-solid theme-primary`.
5. Add a button and a collapse panel for a practice tip. Match the button's target and `aria-controls` to the panel's `id`; start with `aria-expanded="false"`.
6. In `main.js`, make the practice button update the page's status message. A `role="status"` region lets assistive technology announce the update.
7. Add your small custom styles in `styles.css`, then compare your work with the three files in `finish/`.

These are Bootstrap **6** examples. Bootstrap 5 tutorials use some different class names; for example, this lesson uses `md:col-4` rather than `col-md-4`.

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
