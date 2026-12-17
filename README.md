# MakerVault

A personal MakerLab portfolio by Eduardo Mendez for CSC 436, Project 1 at the College of Staten Island. It covers my experiments with 3D printing, laser cutting, electronics and software.

## Live site

Netlify URL pending deployment.

## Run locally

Open `index.html` in a browser. You can also open this folder in VS Code and run the page with Live Server. No packages or build command are required.

## Page structure

One main heading introduces the portfolio. The navigation links jump to Projects, About me and Tools. Each project is an `article` with its own heading. Select **Build notes** to expand the native HTML `details` element and read about a problem or a next step.

## Project photos

Each project has a comment below its title marking the photo location. To include a photo, save the file in an `images` folder beside `index.html` and replace that comment with an image element. Use the exact filename and write alt text that describes the actual photo.

For example, a photo of the fitted shadow box could use this markup.

```html
<img src="images/shadow-box.jpg" alt="Laser-cut panels fitted around the 3D print">
```

## Layout and style

- In `assets/css/styles.css`, the variables in `:root` name the shared colors and font. Change `--blue` to try a different accent.
- Flexbox spaces items along a row, including the navigation and each project’s category and status.
- Grid arranges the projects in a single column by default. The media query at 48rem (usually 768px) adds a second column for wider screens.
- The title is live text. A gradient clipped to the letters creates the silver finish. `clamp()` sets a minimum size, a preferred size based on the screen width and a maximum size. The Space Grotesk bold font and its SIL Open Font License are in `assets/fonts/`.
