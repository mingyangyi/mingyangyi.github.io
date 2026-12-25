const menu = document.querySelector(".menu");
const links = document.querySelector("#links");
const compact = window.matchMedia("(max-width: 960px)");

function setMenu(open) {
  menu.hidden = !compact.matches;
  menu.setAttribute("aria-expanded", String(open));
  links.hidden = compact.matches && !open;
}

setMenu(false);
compact.addEventListener("change", () => setMenu(false));
menu.addEventListener("click", () => setMenu(links.hidden));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !menu.hidden && !links.hidden) {
    setMenu(false);
    menu.focus();
  }
});

const sections = Array.from(document.querySelectorAll("main > section[id]"));
if (sections.length > 1) {
  const navigation = Array.from(links.querySelectorAll("a"));
  let previous;
  function updateNavigation() {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atEnd ? sections[sections.length - 1] :
      sections.filter(section => section.getBoundingClientRect().top <= 115).pop() || sections[0];
    if (current === previous) return;
    previous = current;
    for (const link of navigation) {
      if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  updateNavigation();
  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation);
}

const filters = document.querySelector(".filters");
if (filters) {
  const search = document.querySelector("#search");
  const year = document.querySelector("#year");
  const result = document.querySelector("#results");
  const groups = document.querySelectorAll(".group");
  const papers = Array.from(document.querySelectorAll(".citation"));

  function filterPapers() {
    const query = search.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const paper of papers) {
      const text = paper.textContent.toLowerCase();
      paper.hidden = (year.value && year.value !== paper.dataset.year) ||
        !query.every(term => text.includes(term));
      if (!paper.hidden) count++;
    }
    for (const group of groups) {
      let next = group.nextElementSibling;
      while (next && next.matches(".citation[hidden]")) next = next.nextElementSibling;
      group.hidden = !next || !next.matches(".citation");
    }
    result.textContent = count === papers.length ? "" : count === 0 ?
      "No matches. Try another search or reset the filters." :
      count + " of " + papers.length + " papers";
  }
  filters.hidden = false;
  search.addEventListener("input", filterPapers);
  year.addEventListener("change", filterPapers);
  document.querySelector("#reset").addEventListener("click", () => {
    search.value = "";
    year.value = "";
    filterPapers();
    search.focus();
  });
  window.addEventListener("pageshow", filterPapers);
  filterPapers();
}

const viewer = document.querySelector("#figure-viewer");
if (viewer?.showModal) {
  const enlarged = viewer.querySelector("img");
  const title = viewer.querySelector("#figure-title");
  document.querySelectorAll(".illustration").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const paper = link.closest("article").querySelector("h3 a");
      title.textContent = paper.textContent;
      title.href = paper.href;
      enlarged.src = link.href;
      enlarged.alt = link.querySelector("img").alt;
      viewer.querySelector("p").textContent = "Figure " + link.dataset.figure + ". " + enlarged.alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
}

// Include working paper links when the announcement is shared as plain text.
const copyAd = document.querySelector(".copy-ad");
if (copyAd && navigator.clipboard?.writeText) {
  copyAd.hidden = false;
  const originalLabel = copyAd.textContent;
  let resetLabel;
  copyAd.addEventListener("click", async () => {
    const notice = copyAd.closest("section");
    const body = notice.querySelector(".ad-body").cloneNode(true);
    for (const link of body.querySelectorAll("a[href^='http']")) {
      link.append(" " + link.href);
    }
    for (const list of body.querySelectorAll("ol, ul")) {
      [...list.children].forEach((item, index) => item.prepend((index + 1) + ". "));
    }
    const lines = [...body.querySelectorAll("p, h3, li")].map(el => el.textContent.trim());
    lines.unshift(notice.querySelector("h2").textContent.trim());
    try {
      await navigator.clipboard.writeText(lines.join("\n\n"));
      copyAd.textContent = "已复制";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(notice.querySelector(".ad-body"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyAd.textContent = "请手动复制";
    }
    clearTimeout(resetLabel);
    resetLabel = setTimeout(() => { copyAd.textContent = originalLabel; }, 2400);
  });
}
