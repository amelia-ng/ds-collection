// Toggle the left navigation sidebar and the right table of contents on
// desktop. Each choice is remembered across pages and visits.
// Shortcuts (outside of text inputs): "[" for the left, "]" for the right.
(function () {
  const root = document.documentElement;

  const TOGGLES = [
    {
      key: "sidebar-hidden",        // localStorage key and <html> class
      cls: "sidebar-toggle",        // button class
      shortcut: "[",
      name: "sidebar",
      // panel on the left
      icon: "M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1 2v12h4V6H4Zm6 0v12h10V6H10Z",
      // inserted before the header title, i.e. inside the header strip
      insert: (btn) => {
        const anchor = document.querySelector(".md-header__title");
        if (!anchor) return false;
        anchor.parentNode.insertBefore(btn, anchor);
        return true;
      },
    },
    {
      key: "toc-hidden",
      cls: "toc-toggle",
      shortcut: "]",
      name: "table of contents",
      // panel on the right
      icon: "M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1 2v12h10V6H4Zm12 0v12h4V6h-4Z",
      insert: (btn) => {
        const header = document.querySelector(".md-header__inner");
        if (!header) return false;
        header.appendChild(btn);
        return true;
      },
    },
  ];

  const apply = (t, hidden) => {
    root.classList.toggle(t.key, hidden);
    const btn = document.querySelector("." + t.cls);
    if (btn) {
      const label = (hidden ? "Show " : "Hide ") + t.name;
      btn.title = label + " ( " + t.shortcut + " )";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("aria-pressed", String(hidden));
    }
  };

  const toggle = (t) => {
    const hidden = !root.classList.contains(t.key);
    localStorage.setItem(t.key, hidden ? "1" : "0");
    apply(t, hidden);
  };

  const ensureButton = (t) => {
    if (document.querySelector("." + t.cls)) return;
    const btn = document.createElement("button");
    btn.className = "md-header__button panel-toggle " + t.cls;
    btn.type = "button";
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + t.icon + '"/></svg>';
    btn.addEventListener("click", () => toggle(t));
    t.insert(btn);
  };

  TOGGLES.forEach((t) => apply(t, localStorage.getItem(t.key) === "1"));

  document$.subscribe(() => {
    TOGGLES.forEach((t) => {
      ensureButton(t);
      apply(t, root.classList.contains(t.key));
    });
  });

  // Show the full title of a clipped sidebar item on hover.
  document.addEventListener("mouseover", (e) => {
    const link = e.target.closest && e.target.closest(".md-nav--primary .md-nav__link");
    if (!link) return;
    const text = link.querySelector(".md-ellipsis") || link;
    if (text.scrollWidth > text.clientWidth) link.title = text.textContent.trim();
    else link.removeAttribute("title");
  });

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = TOGGLES.find((x) => x.shortcut === e.key);
    if (!t) return;
    const el = e.target;
    if (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
    toggle(t);
  });
})();
