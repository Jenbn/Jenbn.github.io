
document.addEventListener("DOMContentLoaded", () => {
  const layout = document.querySelector(".article-layout");
  const sidebar = document.querySelector(".article-sidebar");
  const toc = document.getElementById("markdown-toc");

  if (!layout || !sidebar || !toc) return;

  const nav = sidebar.querySelector("nav");
  if (!nav) return;

  // Remember where the original TOC belongs.
  const placeholder = document.createComment(
    "Original table of contents position"
  );
  toc.before(placeholder);

  const desktop = window.matchMedia("(min-width: 1100px)");

  function updateTocPosition() {
    if (desktop.matches) {
      // Move the existing TOC into the sticky sidebar.
      nav.append(toc);
      sidebar.hidden = false;
    } else {
      // Restore the TOC to its position in the article.
      placeholder.after(toc);
      sidebar.hidden = true;
    }
  }

  // Enable the enhanced layout only after setup.
  document.documentElement.classList.add("toc-enhanced");

  updateTocPosition();
  desktop.addEventListener("change", updateTocPosition);

// Highlight the section currently being read.
const tocLinks = [...toc.querySelectorAll('a[href^="#"]')];

const sections = tocLinks
  .map((link) => {
    const id = decodeURIComponent(link.hash.slice(1));
    const heading = document.getElementById(id);
    return heading ? { link, heading } : null;
  })
  .filter(Boolean);

function updateActiveSection() {
  // Only highlight the sticky desktop TOC.
  if (!desktop.matches) {
    tocLinks.forEach((link) => {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");
    });
    return;
  }

  // Find the last heading above the reading position.
  const readingPosition = window.innerHeight * 0.25;

  let current = sections[0];

  for (const section of sections) {
    if (section.heading.getBoundingClientRect().top <= readingPosition) {
      current = section;
    } else {
      break;
    }
  }

  sections.forEach(({ link }) => {
    const active = current && link === current.link;

    link.classList.toggle("is-active", active);

    if (active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

let updateScheduled = false;

function scheduleActiveUpdate() {
  if (updateScheduled) return;

  updateScheduled = true;

  requestAnimationFrame(() => {
    updateScheduled = false;
    updateActiveSection();
  });
}

window.addEventListener("scroll", scheduleActiveUpdate, {
  passive: true
});

window.addEventListener("resize", scheduleActiveUpdate);

desktop.addEventListener("change", scheduleActiveUpdate);

updateActiveSection();

});
