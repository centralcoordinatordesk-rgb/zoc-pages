# Zoc Learnings pages

Draft pages in plain HTML, ready to be converted to WordPress blocks. All links are relative, so this folder works anywhere in a repo.

| File | Address on the website | Styles |
|---|---|---|
| `index.html` | `/` | `css/homepage.css`, `js/homepage.js` |
| `project-management.html` | `/category/project-management/` | `css/category-pages.css` |
| `cybersecurity.html` | `/category/cybersecurity/` | `css/category-pages.css`, `css/cybersecurity.css` |
| `about-us.html` | `/about-us/` | `css/category-pages.css`, `css/about-us.css` |

## For the developer

- **What to convert:** only what sits between `PAGE CONTENT STARTS` and `PAGE CONTENT ENDS` in each file.
- **What to leave out:** the `preview-only` folder, the `noindex` tag, and `css/base.css` with the `fonts` folder. The theme already has its own header, footer, Sora and Manrope.
- **Links:** change file links back to the addresses in the table. `preview-only/not-in-preview.html?page=/contact-us/` means the real link is `/contact-us/`. In the same way, buttons for courses that have no page yet should go to `/coming-soon/` on the website.
- **Class names:** each page's styles are scoped to its outer wrapper (`.zh` homepage, `.zp` category pages, `.zp.zp-about` About Us). Keep the wrapper class when converting. The Market Insights section uses `.zoc-page.zoc-snap`, the same names as the course pages.
- **Enquire bar:** the homepage code on the website also has a few script lines that send the "Enquire with us" bar (`#enquire`) to `/contact-us/`. They are left out here because the bar is not in this preview. Keep that behaviour on the site.
- **Fix to carry over:** `.zh .mq ul{flex:none}` in the reduced-motion part of `css/homepage.css` is new. Without it, logos and reviews overlap for visitors who switch off animations.
- **Reviews:** homepage review cards marked "Sample" hold placeholder text. Replace them with real reviews before launch.
