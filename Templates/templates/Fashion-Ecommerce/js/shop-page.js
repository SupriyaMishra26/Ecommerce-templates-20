/* ============================================================
   SHOP PAGE
   ============================================================ */
import { initNavbar, initFooter, renderProductGrid, showToast } from "./ui.js";
import { filterProducts, PRODUCTS } from "./data/products.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFooter();
  initShop();
});

function initShop() {
  const params   = new URLSearchParams(window.location.search);
  const catParam = params.get("category") || "";
  const qParam   = params.get("q") || "";
  const badgeParam = params.get("badge") || "";

  // Cache DOM refs
  const gridEl        = document.getElementById("products-grid");
  const countEl       = document.getElementById("results-count");
  const sortEl        = document.getElementById("sort-select");
  const activeFilters = document.getElementById("active-filters");
  const filterForm    = document.getElementById("filter-form");

  let currentFilters = {
    category:   catParam,
    subcategory:"",
    minPrice:   null,
    maxPrice:   null,
    sortBy:     "popular",
    q:          qParam,
    badge:      badgeParam,
  };

  // Prefill search from URL
  const searchInput = document.getElementById("shop-search");
  if (searchInput && qParam) searchInput.value = qParam;

  // Set active category radio
  if (catParam && filterForm) {
    const radio = filterForm.querySelector(`input[value="${catParam}"]`);
    if (radio) radio.checked = true;
  }

  render();

  // Sort change
  sortEl?.addEventListener("change", () => {
    currentFilters.sortBy = sortEl.value;
    render();
  });

  // Filter form submit
  filterForm?.addEventListener("change", () => {
    const formData = new FormData(filterForm);
    currentFilters.category   = formData.get("category") || "";
    currentFilters.subcategory = formData.get("subcategory") || "";
    currentFilters.minPrice   = formData.get("min-price") ? Number(formData.get("min-price")) : null;
    currentFilters.maxPrice   = formData.get("max-price") ? Number(formData.get("max-price")) : null;
    render();
  });

  // Search
  document.getElementById("shop-search-btn")?.addEventListener("click", () => {
    currentFilters.q = searchInput?.value.trim() || "";
    render();
  });
  searchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      currentFilters.q = searchInput.value.trim();
      render();
    }
  });

  // Clear all filters
  document.getElementById("clear-filters")?.addEventListener("click", () => {
    currentFilters = { category:"",subcategory:"",minPrice:null,maxPrice:null,sortBy:"popular",q:"",badge:"" };
    filterForm?.reset();
    if (searchInput) searchInput.value = "";
    if (sortEl) sortEl.value = "popular";
    render();
    history.replaceState({}, "", window.location.pathname);
  });

  function render() {
    let results = filterProducts({
      category:   currentFilters.category,
      subcategory:currentFilters.subcategory,
      minPrice:   currentFilters.minPrice,
      maxPrice:   currentFilters.maxPrice,
      sortBy:     currentFilters.sortBy,
    });

    // Text search
    if (currentFilters.q) {
      const q = currentFilters.q.toLowerCase();
      results = results.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
      );
    }

    // Badge filter
    if (currentFilters.badge) {
      results = results.filter(p => p.badge === currentFilters.badge);
    }

    // Update grid
    renderProductGrid(results, gridEl);

    // Update count
    if (countEl) countEl.textContent = `${results.length} product${results.length !== 1 ? "s" : ""}`;

    // Active filter chips
    if (activeFilters) {
      const chips = [];
      if (currentFilters.category)    chips.push({ label: currentFilters.category,    key:"category" });
      if (currentFilters.subcategory) chips.push({ label: currentFilters.subcategory, key:"subcategory" });
      if (currentFilters.q)           chips.push({ label: `"${currentFilters.q}"`,    key:"q" });
      if (currentFilters.badge)       chips.push({ label: currentFilters.badge,        key:"badge" });
      if (currentFilters.minPrice)    chips.push({ label: `Min $${currentFilters.minPrice}`, key:"minPrice" });
      if (currentFilters.maxPrice)    chips.push({ label: `Max $${currentFilters.maxPrice}`, key:"maxPrice" });

      activeFilters.innerHTML = chips.map(c => `
        <span class="active-filter">
          ${c.label}
          <button onclick="clearFilter('${c.key}')" aria-label="Remove filter">✕</button>
        </span>
      `).join("");
    }
  }

  // Expose clearFilter globally for inline onclick
  window.clearFilter = function(key) {
    currentFilters[key] = key === "minPrice" || key === "maxPrice" ? null : "";
    if (filterForm) {
      if (key === "category")    filterForm.querySelector("input[name='category']:checked") && (filterForm.querySelector("input[name='category']:checked").checked = false);
      if (key === "subcategory") filterForm.querySelector("input[name='subcategory']:checked") && (filterForm.querySelector("input[name='subcategory']:checked").checked = false);
      if (key === "minPrice")    filterForm.querySelector("input[name='min-price']") && (filterForm.querySelector("input[name='min-price']").value = "");
      if (key === "maxPrice")    filterForm.querySelector("input[name='max-price']") && (filterForm.querySelector("input[name='max-price']").value = "");
    }
    render();
  };
}
