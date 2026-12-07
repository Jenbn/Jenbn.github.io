document.addEventListener("DOMContentLoaded", () => {
  const regions = document.querySelectorAll(".table-scroll");

  if (!regions.length) return;

  function updateTable(region) {
    const hintId = region.getAttribute("aria-describedby");
    const hint = hintId ? document.getElementById(hintId) : null;

    // Allow a 1px tolerance for fractional widths.
    const overflows = region.scrollWidth > region.clientWidth + 1;

    if (overflows) {
      region.setAttribute("tabindex", "0");
      region.setAttribute("role", "region");
      if (hint) hint.hidden = false;
    } else {
      region.removeAttribute("tabindex");
      region.removeAttribute("role");
      if (hint) hint.hidden = true;
    }
  }

  const observer = new ResizeObserver(() => {
    regions.forEach(updateTable);
  });

  regions.forEach((region) => {
    updateTable(region);
    observer.observe(region);

    const table = region.querySelector("table");
    if (table) observer.observe(table);
  });

  window.addEventListener("resize", () => {
    regions.forEach(updateTable);
  });

  if (document.fonts) {
    document.fonts.ready.then(() => {
      regions.forEach(updateTable);
    });
  }
});
