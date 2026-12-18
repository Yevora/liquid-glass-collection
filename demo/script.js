(function () {
  "use strict";

  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var thumb = document.querySelector(".segmented .thumb");
  var panels = tabs.map(function (tab) {
    return document.getElementById(tab.getAttribute("aria-controls"));
  });
  var hashes = ["web-liquid-glass", "the-best-liquid-glass", "liquid-glass-webgl"];
  var current = -1;

  function loadPanel(panel) {
    var frame = panel.querySelector("iframe");
    if (frame && !frame.getAttribute("src")) {
      panel.classList.add("is-loading");
      frame.addEventListener("load", function () {
        panel.classList.remove("is-loading");
      }, { once: true });
      frame.setAttribute("src", frame.getAttribute("data-src"));
    }
  }

  function select(index, focus) {
    if (index === current) return;
    current = index;
    tabs.forEach(function (tab, i) {
      var active = i === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      var panel = panels[i];
      if (active) {
        panel.hidden = false;
        loadPanel(panel);
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            panel.classList.add("is-active");
          });
        });
      } else {
        panel.classList.remove("is-active");
        panel.hidden = true;
      }
    });
    thumb.style.transform = "translateX(" + index * 100 + "%)";
    if (location.hash !== "#" + hashes[index]) {
      history.replaceState(null, "", "#" + hashes[index]);
    }
    if (focus) tabs[index].focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { select(i, false); });
    tab.addEventListener("keydown", function (event) {
      var next = null;
      if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        select(next, true);
      }
    });
  });

  // Always open on the middle segment (The Best Liquid Glass),
  // regardless of any hash left over from a previous visit.
  select(1, false);
})();
