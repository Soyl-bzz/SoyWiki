SETUP

1. Create a public GitHub repo and upload all files in this folder to the root.
2. Repo Settings > Pages > deploy from the main branch, root folder.
3. Comments (shared and persistent) use Giscus, which stores them in GitHub Discussions:
   a. Repo Settings > General > Features > tick "Discussions".
   b. Install the Giscus app: https://github.com/apps/giscus (give it access to your repo).
   c. Go to https://giscus.app, enter your repo, choose the "General" category, and copy the
      data-repo-id and data-category-id values it shows.
   d. Paste them into the GISCUS block at the top of site.js.
4. Visitors sign in with GitHub to comment. Each page gets its own comment thread.

EDITING
- Add a page: copy notes.html, rename it, then add it to PAGES in site.js.
- Change the wiki name: SITE_NAME in site.js.
- Colors and fonts: top of style.css.
