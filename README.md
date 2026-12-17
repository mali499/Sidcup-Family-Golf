# Sidcup Family Golf

A frontend practice project inspired by the Sidcup Family Golf website. I built this single-page demo to practise responsive layouts and learn how to coordinate video, scrolling and pointer interactions with GSAP.


## What I practised

- **Scroll-driven animation.** I used GSAP ScrollTrigger to shrink the fixed navbar and fade the background video to black. Scrolling back up reverses the transition.
- **Pointer tracking.** I used GSAP quickTo to make a soft green glow follow the cursor with a slight delay. The cursor expands into a ring over interactive elements.
- **CSS transitions.** I used clip-path to reveal card details from the pointer's entry point. The closing links reveal photos and change the outline of the heading above them.
- **Continuous motion.** I duplicated the scrolling text to make a seamless loop and measured its width to set the animation speed.
- **Responsive design.** I combined Grid, Flexbox, clamp() and GSAP matchMedia to adjust layout, animation distance and timing. Touch layouts keep card descriptions visible.
- **Accessibility.** I practised keyboard navigation, Escape to close the menu, reduced-motion preferences and a manual motion toggle.

## Built with

| Technology | Role |
| --- | --- |
| HTML5 | Page structure, section links and inline video |
| CSS | Responsive layouts, image masks, typography and hover effects |
| Vanilla JavaScript | DOM events, menu state and motion controls |
| GSAP 3.13 and ScrollTrigger | Timelines of movement linked to scrolling and pointer input |
| Montserrat | Locally hosted variable font |

## Project structure

| Path | Contents |
| --- | --- |
| `index.html` | Site entry point |
| `css/style.css` | Layout, breakpoints and visual effects |
| `js/main.js` | Navigation, cursor and animation logic |
| `js/vendor/` | GSAP and ScrollTrigger browser builds |
| `assets/images/` | Section photos and video poster |
| `assets/videos/` | Compressed MP4 background |
| `assets/fonts/` | Montserrat and its license |

## 🚀 Live Demo

Experience smooth scroll-driven animations, interactive hover
effects, and responsive layouts built with GSAP and JavaScript.

**[Explore the Live Website →](https://mali499.github.io/Sidcup-Family-Golf/)**

## Run locally

Open `index.html` in a browser or run `python -m http.server 8000` from the project folder and visit [localhost](http://localhost:8000/). All site assets are local. No package installation or build step is required.

## Try the interactions

1. Scroll slowly past the hero and back up to see the fade reverse.
2. Hover over individual words in the moving text, then enter a card from different edges.
3. Scroll past the moving quotation marks and hover over the three closing links.
4. Narrow the browser window, use the mobile menu and try the motion toggle.

## Deploy with GitHub Pages

Push the contents of this folder to the main branch with `index.html` at the repository root. In Settings → Pages, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. See the [GitHub Pages guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Credits and scope

This is an independent learning project inspired by Sidcup Family Golf. It demonstrates frontend interactions only. Booking and payment services are outside its scope.

The photos are stills from the project video. The venue branding and media belong to their respective owners. Confirm permission before redistributing these assets. [GSAP](https://gsap.com/) and ScrollTrigger retain their original license notices. Montserrat is distributed under the [SIL Open Font License](assets/fonts/OFL.txt).
