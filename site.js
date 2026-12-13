/* Shared navigation + comment section. Edit the pages list to add/rename pages. */
const PAGES = [
  ["index.html", "Home"],
  ["notes.html", "Notes"],
  ["gallery.html", "Gallery"],
  ["resources.html", "Resources"]
];
const SITE_NAME = "My Wiki";

/* ---- Comments (Giscus, stored in GitHub Discussions) ----
   Setup: see README.txt. Paste the values from https://giscus.app below. */
const GISCUS = {
  repo: "YOUR-USERNAME/YOUR-REPO",
  repoId: "YOUR_REPO_ID",
  category: "General",
  categoryId: "YOUR_CATEGORY_ID"
};

(function () {
  const here = location.pathname.split("/").pop() || "index.html";
  const links = PAGES.map(([href, label]) =>
    `<a class="link" href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  document.getElementById("nav").innerHTML =
    `<a class="site" href="index.html">${SITE_NAME}</a><div class="links">${links}</div>`;

  const box = document.getElementById("comments");
  if (!box) return;
  if (GISCUS.repoId.startsWith("YOUR")) {
    box.innerHTML = "<h2>Comments</h2><p>Comments aren't set up yet. Open <code>site.js</code> and fill in the GISCUS settings (see README.txt).</p>";
    return;
  }
  box.innerHTML = "<h2>Comments</h2>";
  const s = document.createElement("script");
  s.src = "https://giscus.app/client.js";
  s.async = true;
  s.crossOrigin = "anonymous";
  Object.entries({
    "data-repo": GISCUS.repo, "data-repo-id": GISCUS.repoId,
    "data-category": GISCUS.category, "data-category-id": GISCUS.categoryId,
    "data-mapping": "pathname", "data-strict": "0",
    "data-reactions-enabled": "1", "data-emit-metadata": "0",
    "data-input-position": "top", "data-theme": "preferred_color_scheme", "data-lang": "en"
  }).forEach(([k, v]) => s.setAttribute(k, v));
  box.appendChild(s);
})();
