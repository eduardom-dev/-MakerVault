# MakerVault

A personal MakerLab portfolio by Eduardo Mendez for CSC 436, Project 1 at the College of Staten Island. It covers my experiments with 3D printing, laser cutting, electronics and software.

## Live site

Netlify URL pending deployment.

## Run locally

Keep all six files in the same folder. Open `index.html` in a browser. You can also open this folder in VS Code and run the page with Live Server. No packages or build command are required.

## Page structure

One main heading introduces the portfolio. The navigation links jump to Projects, About me and Tools. Each project is an `article` with its own heading. Select **Build notes** to expand the native HTML `details` element and read about a problem or a next step.

## Project photos

Each project has a comment below its title marking the photo location. To include a photo, save the file beside `index.html` and replace that comment with an image element. Use the exact filename and write alt text that describes the actual photo.

For example, a photo of the fitted shadow box could use this markup.

```html
<img src="shadow-box.jpg" alt="Laser-cut panels fitted around the 3D print">
```

## Layout and style

- In `styles.css`, the variables in `:root` name the shared colors and font. Change `--blue` to try a different accent.
- Flexbox spaces items along a row, including the navigation and each project’s category and status.
- Grid arranges the projects in a single column by default. The media query at 48rem (usually 768px) adds a second column for wider screens.
- The title is live text. A gradient clipped to the letters creates the silver finish. `clamp()` sets a minimum size, a preferred size based on the screen width and a maximum size. The Space Grotesk bold font and its SIL Open Font License are beside `index.html` in `SpaceGrotesk_700Bold.ttf` and `OFL.txt`.

## Category filters

1. The script uses `defer` so the browser reads the HTML before running `script.js`.
2. Each button listens for a click. In `showProjects`, the selected button’s `data-filter` is compared with each article’s `data-category`.
3. The `hidden` property hides a nonmatching project. The All button matches every category. A counter tracks the visible results.
4. The active button has `aria-pressed="true"`. This reports the selection to assistive technology and gives CSS a way to turn that button blue.

To add a second printing project, copy the first article, keep `data-category="printing"` and change the text. Refresh and select **3D Printing**. The count should become two. The script counts the articles automatically. On wide screens, `auto-fit` in the project grid lets one result take up the full row. Each column needs at least 45% of the row, so at most two columns fit.

## Quick checks

Try each category, return to All and open Build notes. Use Tab and Enter to repeat the test with a keyboard. Check that the navigation, buttons and project text fit on a 375px screen.
