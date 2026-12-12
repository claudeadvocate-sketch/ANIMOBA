# THE ANIMOBA

A static hero roster website. No build step and nothing to install: it is plain HTML, CSS and JavaScript.

## Files

- `index.html` - the page shell (header, roster area, footer)
- `style.css` - all styling, light and dark themes
- `app.js` - all behavior (filters, hero pages, effects, favorites, theme toggle)
- `heroes.js` - the hero data. **This is the file you add heroes to.**
- `images/<hero-name>/` - one folder per hero: `card.webp` (tall roster card, about 480 px wide), `art.webp` (sharper tall art for the full-screen viewer, about 720 px wide), `portrait.webp` (landscape portrait), `skill-1.webp` to `skill-5.webp` (skill icons)
- `.nojekyll` - tells GitHub Pages to serve the files as they are

## Try it on your computer

Double-click `index.html`. Everything works except the colored glow on the cards, because browsers block reading local image files. The glow appears once the site is hosted.

## Put it online with GitHub Pages (free)

1. Create a free GitHub account and make a new **public** repository.
2. Upload everything in this folder to it (including the `images` folder and `.nojekyll`). The website uploader takes about 100 files at a time, so a big roster needs several batches. GitHub Desktop or Claude Code avoids that limit.
3. In the repository go to **Settings, then Pages**. Under "Build and deployment" choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, and save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

(GitHub's menus change over time, so follow their Pages documentation if a step looks different.)

## Add a hero

1. Make a folder `images/<hero-name-in-lowercase-with-dashes>/` and put the images in it using the file names above.
2. Add one entry to the `H` list in `heroes.js`. Copy an existing hero and change it:

```
{n:"Hero Name", x:"images/hero-name/art.webp", c:"images/hero-name/card.webp",
 s:0,                    // series: position in the S list at the top of heroes.js (0 is the first)
 r:["F"],                // class letters, one or two: F Fighter, A Assassin, M Mage, T Tank, S Support, K Marksman (first is the main class)
 title:"Short title", spec:"Specialty, Specialty", lane:["Top"],   // one or two lanes from Top, Jungle, Mid, Bot, Roam (first is the main lane)
 d:3,                    // difficulty 1 to 5
 ov:"Overview paragraph.", q:"Quote.",
 p:"images/hero-name/portrait.webp",
 skills:[
  {slot:"Passive", name:"Skill name", i:"images/hero-name/skill-1.webp",
   meta:[["Cooldown","8s"]], d:"What the skill does."},
  ... Ability 1, Ability 2, Ability 3, Ultimate ...
 ]},
```

3. If the hero is from a new series, add the series name to the `S` list first and use its position number for `s`.

Keep image files reasonably small (WebP, card around 50 KB, art around 80 KB). Unlike the version published inside Claude, there is no 16 MB page limit here.

## Weapon section

Each hero page shows a weapon card under the quote. The text lives in the `WP` list at the bottom of `heroes.js` (name, kind, short description). The basic attack line (melee or ranged, and its range) is filled in from the hero's stats automatically. To add a picture, save a landscape image (about 400 x 300, WebP) as `images/<hero-name>/weapon.webp` and add `i:"images/<hero-name>/weapon.webp"` to that hero's entry in `WP`. Until then the card shows a letter tile.

