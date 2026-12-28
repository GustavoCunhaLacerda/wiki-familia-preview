const menuWiki = document.querySelector("nav");
const pageWiki = location.pathname.split("/").pop() || "index.html";
const typeWiki = new URLSearchParams(location.search).get("tipo");
const selectedWiki = pageWiki === "pessoa.html" ? (location.search === "?id=voce" ? "pessoa.html?id=voce" : "index.html") : pageWiki +
  (pageWiki === "eventos.html" && typeWiki ? "?tipo=" + encodeURIComponent(typeWiki) : "");
for (const link of menuWiki.querySelectorAll("a")) {
  if (link.getAttribute("href") === selectedWiki) link.setAttribute("aria-current", "page");
}

