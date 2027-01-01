(function () {
  "use strict";

  try {
    // 1. Mobile navigation drawer
    var menuBtn = document.getElementById("mobile-menu-btn");
    var mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      var closeMenu = function () {
        mobileNav.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Apri menu di navigazione");
      };
      menuBtn.addEventListener("click", function () {
        var isOpen = !mobileNav.hidden;
        if (isOpen) {
          closeMenu();
        } else {
          mobileNav.hidden = false;
          menuBtn.setAttribute("aria-expanded", "true");
          menuBtn.setAttribute("aria-label", "Chiudi menu di navigazione");
        }
      });
      var mobileLinks = mobileNav.querySelectorAll("a");
      for (var i = 0; i < mobileLinks.length; i += 1) {
        mobileLinks[i].addEventListener("click", closeMenu);
      }
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && !mobileNav.hidden) {
          closeMenu();
          menuBtn.focus();
        }
      });
    }

    // 2. Patcher interactive module size calculator (SWTOR: base texts + optional modules)
    var modInputs = document.querySelectorAll(".js-mod-toggle");
    var summaryEl = document.getElementById("mockup-summary");
    var updateMockupSummary = function () {
      if (!summaryEl) return;
      var totalMb = 23.0;
      var count = 1;
      for (var j = 0; j < modInputs.length; j += 1) {
        var cb = modInputs[j];
        if (cb.checked) {
          count += 1;
          var mb = Number(cb.getAttribute("data-mb") || "0");
          if (isFinite(mb)) totalMb += mb;
        }
      }
      var sizeLabel =
        totalMb >= 1000
          ? "~" + (totalMb / 1024).toFixed(2).replace(".", ",") + " GB"
          : "~" + Math.round(totalMb) + " MB";
      summaryEl.innerHTML =
        "Pacchetto selezionato: <strong>" +
        count +
        (count === 1 ? " modulo" : " moduli") +
        "</strong> · " +
        sizeLabel;
    };
    for (var k = 0; k < modInputs.length; k += 1) {
      modInputs[k].addEventListener("change", updateMockupSummary);
    }
    updateMockupSummary();

    // 3. Canon showcase tabs
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".showcase-tab"));
    var panels = Array.prototype.slice.call(document.querySelectorAll(".showcase-panel"));
    var activateTab = function (tabBtn) {
      var targetId = tabBtn.getAttribute("aria-controls");
      for (var t = 0; t < tabs.length; t += 1) {
        var isSel = tabs[t] === tabBtn;
        tabs[t].classList.toggle("is-active", isSel);
        tabs[t].setAttribute("aria-selected", isSel ? "true" : "false");
      }
      for (var p = 0; p < panels.length; p += 1) {
        var match = panels[p].id === targetId;
        panels[p].classList.toggle("is-active", match);
        panels[p].hidden = !match;
      }
    };
    for (var tIdx = 0; tIdx < tabs.length; tIdx += 1) {
      (function (idx) {
        tabs[idx].addEventListener("click", function () {
          activateTab(tabs[idx]);
        });
        tabs[idx].addEventListener("keydown", function (ev) {
          if (ev.key === "ArrowRight") {
            ev.preventDefault();
            var next = tabs[(idx + 1) % tabs.length];
            activateTab(next);
            next.focus();
          } else if (ev.key === "ArrowLeft") {
            ev.preventDefault();
            var prev = tabs[(idx - 1 + tabs.length) % tabs.length];
            activateTab(prev);
            prev.focus();
          }
        });
      })(tIdx);
    }

    // 4. Maschile / Femminile (text_it / text_it_f) live switch
    var genderBtns = document.querySelectorAll("[data-gender]");
    var genderVals = document.querySelectorAll(".js-gender-val");
    for (var g = 0; g < genderBtns.length; g += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var mode = btn.getAttribute("data-gender") === "f" ? "f" : "m";
          for (var b = 0; b < genderBtns.length; b += 1) {
            var active = genderBtns[b] === btn;
            genderBtns[b].classList.toggle("is-active", active);
            genderBtns[b].setAttribute("aria-pressed", active ? "true" : "false");
          }
          for (var v = 0; v < genderVals.length; v += 1) {
            var text = genderVals[v].getAttribute(mode === "f" ? "data-f" : "data-m");
            if (text) genderVals[v].textContent = text;
          }
        });
      })(genderBtns[g]);
    }

    // Shared 1-click clipboard helper
    var copyTextWithFeedback = function (btn, val) {
      if (!val) return;
      var markCopied = function () {
        btn.textContent = "Copiato";
        btn.classList.add("is-copied");
        window.setTimeout(function () {
          btn.textContent = "Copia";
          btn.classList.remove("is-copied");
        }, 1500);
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(val).then(markCopied, function () {});
      } else {
        try {
          var ta = document.createElement("textarea");
          ta.value = val;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          markCopied();
        } catch (e) {}
      }
    };

    // 5. Chat commands live search, category filter & 1-click copy
    var cmdSearch = document.getElementById("cmd-search");
    var filterBtns = document.querySelectorAll("#comandi .filter-pill");
    var cmdRows = document.querySelectorAll("#cmd-list .cmd-row");
    var cmdCount = document.getElementById("cmd-count");
    var cmdEmpty = document.getElementById("cmd-empty");
    var activeFilter = "all";

    var applyCommandFilters = function () {
      var q = cmdSearch ? cmdSearch.value.trim().toLowerCase() : "";
      var visible = 0;
      for (var r = 0; r < cmdRows.length; r += 1) {
        var row = cmdRows[r];
        var cat = row.getAttribute("data-cat") || "";
        var hay = (row.getAttribute("data-search") || row.textContent || "").toLowerCase();
        var matchCat = activeFilter === "all" || cat === activeFilter;
        var matchQuery = !q || hay.indexOf(q) !== -1;
        var show = matchCat && matchQuery;
        row.hidden = !show;
        if (show) visible += 1;
      }
      if (cmdCount) {
        cmdCount.textContent =
          visible === 1 ? "1 comando visualizzato" : visible + " comandi visualizzati";
      }
      if (cmdEmpty) {
        cmdEmpty.hidden = visible > 0;
      }
    };

    if (cmdSearch) {
      cmdSearch.addEventListener("input", applyCommandFilters);
    }
    for (var f = 0; f < filterBtns.length; f += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeFilter = btn.getAttribute("data-filter") || "all";
          for (var x = 0; x < filterBtns.length; x += 1) {
            var active = filterBtns[x] === btn;
            filterBtns[x].classList.toggle("is-active", active);
            filterBtns[x].setAttribute("aria-pressed", active ? "true" : "false");
          }
          applyCommandFilters();
        });
      })(filterBtns[f]);
    }

    var copyBtns = document.querySelectorAll(".js-copy-cmd");
    for (var c = 0; c < copyBtns.length; c += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          copyTextWithFeedback(btn, btn.getAttribute("data-copy") || "");
        });
      })(copyBtns[c]);
    }

    // 6. Interactive Glossario SWTOR v1.45 search, category filter & progressive reveal
    var glossaryGrid = document.getElementById("glossary-grid");
    var glossaryFilters = document.getElementById("glossary-filters");
    var glossarySearch = document.getElementById("glossary-search");
    var glossaryCount = document.getElementById("glossary-count");
    var glossaryEmpty = document.getElementById("glossary-empty");
    var glossaryMore = document.getElementById("glossary-more");
    var glossaryProgress = document.getElementById("glossary-progress");
    var glossaryLoadMore = document.getElementById("glossary-load-more");

    if (glossaryGrid) {
      glossaryGrid.addEventListener("click", function (ev) {
        var target = ev.target;
        if (target && target.classList && target.classList.contains("js-copy-glossary")) {
          copyTextWithFeedback(target, target.getAttribute("data-copy") || "");
        }
      });

      var glossaryUrl = glossaryGrid.getAttribute("data-glossary-url") || "../assets/glossary-data.json";
      if (typeof window.fetch === "function") {
        window
          .fetch(glossaryUrl)
          .then(function (res) {
            return res.ok ? res.json() : null;
          })
          .then(function (data) {
            if (!data || !Array.isArray(data.terms)) {
              if (glossaryCount) glossaryCount.textContent = "Impossibile caricare i termini.";
              return;
            }

            var terms = data.terms;
            var activeCat = "all";
            var PAGE_SIZE = 48;
            var filteredTerms = [];
            var renderedCount = 0;
            var observer = null;

            var buildGlossaryCard = function (item) {
              var card = document.createElement("article");
              card.className = "glossary-card";

              var main = document.createElement("div");
              main.className = "glossary-main";

              var pair = document.createElement("div");
              pair.className = "glossary-pair";

              var enSpan = document.createElement("span");
              enSpan.className = "glossary-en";
              enSpan.textContent = item.en;
              pair.appendChild(enSpan);

              var arrow = document.createElement("span");
              arrow.className = "glossary-arrow";
              arrow.setAttribute("aria-hidden", "true");
              arrow.textContent = item.preserved ? "=" : "→";
              pair.appendChild(arrow);

              var itSpan = document.createElement("span");
              itSpan.className = item.preserved ? "glossary-it is-preserved" : "glossary-it";
              itSpan.textContent = item.preserved ? item.it + " (invariato)" : item.it;
              pair.appendChild(itSpan);

              var tag = document.createElement("span");
              tag.className = "cmd-cat-tag";
              tag.textContent = item.label;

              main.appendChild(pair);
              main.appendChild(tag);

              var copyBtn = document.createElement("button");
              copyBtn.className = "btn-copy js-copy-glossary";
              copyBtn.type = "button";
              copyBtn.setAttribute("data-copy", item.en + " -> " + item.it);
              copyBtn.setAttribute("aria-label", "Copia " + item.en + " -> " + item.it);
              copyBtn.textContent = "Copia";

              card.appendChild(main);
              card.appendChild(copyBtn);
              return card;
            };

            var updateGlossaryStatus = function () {
              var totalFiltered = filteredTerms.length;
              if (glossaryCount) {
                if (totalFiltered === 0) {
                  glossaryCount.textContent = "0 termini trovati";
                } else if (totalFiltered === 1) {
                  glossaryCount.textContent = "1 termine trovato";
                } else if (renderedCount < totalFiltered) {
                  glossaryCount.textContent =
                    "Mostrati " +
                    renderedCount +
                    " di " +
                    totalFiltered +
                    " termini" +
                    (totalFiltered < terms.length ? " (su " + terms.length + " totali)" : "");
                } else {
                  glossaryCount.textContent =
                    totalFiltered +
                    " termini visualizzati" +
                    (totalFiltered < terms.length ? " su " + terms.length : "");
                }
              }
              if (glossaryEmpty) {
                glossaryEmpty.hidden = totalFiltered > 0;
              }
              if (glossaryMore) {
                var remaining = totalFiltered - renderedCount;
                glossaryMore.hidden = remaining <= 0;
                if (remaining > 0) {
                  if (glossaryProgress) {
                    glossaryProgress.textContent =
                      "Mostrati " +
                      renderedCount +
                      " di " +
                      totalFiltered +
                      " termini · scorri per caricarne altri";
                  }
                  if (glossaryLoadMore) {
                    var nextCount = Math.min(PAGE_SIZE, remaining);
                    glossaryLoadMore.textContent =
                      nextCount === 1
                        ? "Carica l'ultimo termine"
                        : "Carica altri " + nextCount + " termini";
                  }
                }
              }
            };

            var appendNextBatch = function () {
              if (renderedCount >= filteredTerms.length) {
                if (observer && glossaryMore) observer.unobserve(glossaryMore);
                updateGlossaryStatus();
                return;
              }
              var end = Math.min(renderedCount + PAGE_SIZE, filteredTerms.length);
              var frag = document.createDocumentFragment();
              for (var idx = renderedCount; idx < end; idx += 1) {
                frag.appendChild(buildGlossaryCard(filteredTerms[idx]));
              }
              glossaryGrid.appendChild(frag);
              renderedCount = end;
              updateGlossaryStatus();

              if (observer && glossaryMore) {
                observer.unobserve(glossaryMore);
                if (renderedCount < filteredTerms.length) {
                  var scheduleObserve =
                    typeof window.requestAnimationFrame === "function"
                      ? window.requestAnimationFrame
                      : function (fn) {
                          window.setTimeout(fn, 0);
                        };
                  scheduleObserve(function () {
                    if (observer && glossaryMore && renderedCount < filteredTerms.length) {
                      observer.observe(glossaryMore);
                    }
                  });
                }
              }
            };

            var renderGlossary = function () {
              var q = glossarySearch ? glossarySearch.value.trim().toLowerCase() : "";
              filteredTerms = [];
              for (var idx = 0; idx < terms.length; idx += 1) {
                var item = terms[idx];
                if (activeCat !== "all" && item.cat !== activeCat) continue;
                if (q) {
                  var hay = (item.en + " " + item.it + " " + item.label).toLowerCase();
                  if (hay.indexOf(q) === -1) continue;
                }
                filteredTerms.push(item);
              }
              renderedCount = 0;
              glossaryGrid.innerHTML = "";
              appendNextBatch();
            };

            if (glossaryFilters && Array.isArray(data.categories)) {
              var fragPills = document.createDocumentFragment();
              var allBtn = document.createElement("button");
              allBtn.className = "filter-pill is-active";
              allBtn.type = "button";
              allBtn.setAttribute("data-gcat", "all");
              allBtn.setAttribute("aria-pressed", "true");
              allBtn.textContent = "Tutti (" + terms.length + ")";
              fragPills.appendChild(allBtn);

              for (var i = 0; i < data.categories.length; i += 1) {
                var cat = data.categories[i];
                var btn = document.createElement("button");
                btn.className = "filter-pill";
                btn.type = "button";
                btn.setAttribute("data-gcat", cat.id);
                btn.setAttribute("aria-pressed", "false");
                btn.textContent = cat.label + " (" + cat.count + ")";
                fragPills.appendChild(btn);
              }
              glossaryFilters.innerHTML = "";
              glossaryFilters.appendChild(fragPills);

              glossaryFilters.addEventListener("click", function (ev) {
                var btn = ev.target;
                if (!btn || !btn.getAttribute || !btn.classList.contains("filter-pill")) return;
                activeCat = btn.getAttribute("data-gcat") || "all";
                var allPills = glossaryFilters.querySelectorAll(".filter-pill");
                for (var p = 0; p < allPills.length; p += 1) {
                  var isAct = allPills[p] === btn;
                  allPills[p].classList.toggle("is-active", isAct);
                  allPills[p].setAttribute("aria-pressed", isAct ? "true" : "false");
                }
                renderGlossary();
              });
            }

            if (glossaryLoadMore) {
              glossaryLoadMore.addEventListener("click", appendNextBatch);
            }

            if ("IntersectionObserver" in window && glossaryMore) {
              observer = new IntersectionObserver(
                function (entries) {
                  if (entries[0] && entries[0].isIntersecting && renderedCount < filteredTerms.length) {
                    appendNextBatch();
                  }
                },
                { rootMargin: "320px 0px" }
              );
            }

            if (glossarySearch) {
              glossarySearch.addEventListener("input", renderGlossary);
            }
            renderGlossary();
          })
          .catch(function () {
            if (glossaryCount) glossaryCount.textContent = "Impossibile caricare i termini.";
          });
      }
    }

    // 7. Silent live sync with GitHub Latest texts release (badge only; Store URL stays canonical)
    if (typeof window.fetch === "function") {
      window
        .fetch("https://api.github.com/repos/dylantorresin/vesper-swtor-launcher/releases/latest", {
          headers: { Accept: "application/vnd.github+json" }
        })
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (rel) {
          if (!rel) return;
          var tag = typeof rel.tag_name === "string" ? rel.tag_name.trim() : "";
          var badge = document.getElementById("live-version-badge");
          if (!tag || !badge) return;
          var textsMatch = /^texts-([0-9]+\.[0-9]+(?:\.[0-9]+)?[a-z]?)-r(\d+)$/i.exec(tag);
          if (textsMatch) {
            badge.textContent =
              "Vesper Launcher v2.3.0 · Testi " +
              textsMatch[1] +
              " r" +
              textsMatch[2] +
              " · Microsoft Store";
          } else if (/^v\d+\.\d+\.\d+$/.test(tag)) {
            badge.textContent = "Vesper Launcher " + tag + " · Testi 8.0c r7 · Microsoft Store";
          }
        })
        .catch(function () {});

      // 7b. Live anonymous community stats (Cloudflare Worker + D1, zero PII)
      var commNumEl = document.getElementById("live-community-installs");
      var commLblEl = document.getElementById("live-community-label");
      var commSubEl = document.getElementById("live-community-breakdown");
      if (commNumEl) {
        window
          .fetch("https://vesper-stats.dyl-server.dev/api/v1/stats")
          .then(function (res) {
            return res.ok ? res.json() : null;
          })
          .then(function (data) {
            var g = data && data.swtor;
            if (!g || typeof g.unique_installs !== "number") return;
            var fmtIt = function (n) {
              return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            };
            commNumEl.setAttribute("data-count-to", String(g.unique_installs));
            if (!commNumEl.classList.contains("is-counting")) {
              commNumEl.textContent = fmtIt(g.unique_installs);
            }
            if (commLblEl) {
              commLblEl.textContent =
                "Installazioni uniche · " + fmtIt(g.total_downloads) + " pacchetti";
            }
            if (commSubEl && g.packages) {
              var p = g.packages;
              commSubEl.textContent =
                "Testi " +
                fmtIt(p.texts && p.texts.unique) +
                " · Schermate " +
                fmtIt(p.loading_screens && p.loading_screens.unique) +
                " · Video " +
                fmtIt(p.videos && p.videos.unique);
            }
          })
          .catch(function () {});
      }
    }

    // 8. Shared KPI / Stats count-up animations
    var reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var formatItalianNumber = function (val, decimals) {
      if (decimals > 0) {
        var parts = val.toFixed(decimals).split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        return parts.join(",");
      }
      return String(Math.round(val)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    };

    var counterEls = document.querySelectorAll("[data-count-to]");
    if (counterEls.length) {
      var animateCounter = function (el, delayMs) {
        if (el.getAttribute("data-counted") === "1") return;
        el.setAttribute("data-counted", "1");
        var target = Number(el.getAttribute("data-count-to") || "0");
        var decimals = Math.max(0, parseInt(el.getAttribute("data-count-decimals") || "0", 10) || 0);
        var suffix = el.getAttribute("data-count-suffix") || "";
        if (!isFinite(target)) return;
        if (reducedMotion || typeof window.requestAnimationFrame !== "function") {
          el.textContent = formatItalianNumber(target, decimals) + suffix;
          return;
        }
        var duration = 1150;
        var wait = Math.max(0, delayMs || 0);
        var startTs = null;
        el.classList.add("is-counting");
        var step = function (ts) {
          var liveTarget = Number(el.getAttribute("data-count-to") || "0");
          if (isFinite(liveTarget)) target = liveTarget;
          if (startTs === null) startTs = ts + wait;
          var elapsed = ts - startTs;
          if (elapsed < 0) {
            el.textContent = formatItalianNumber(0, decimals) + suffix;
            window.requestAnimationFrame(step);
            return;
          }
          var progress = Math.min(elapsed / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = formatItalianNumber(target * eased, decimals) + suffix;
          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            el.textContent = formatItalianNumber(target, decimals) + suffix;
            el.classList.remove("is-counting");
          }
        };
        window.requestAnimationFrame(step);
      };

      var counterDelays = [];
      for (var cIdx = 0; cIdx < counterEls.length; cIdx += 1) {
        var cEl = counterEls[cIdx];
        var cGroup = cEl.closest ? cEl.closest(".stats-grid") : null;
        var cGroupEls = cGroup ? cGroup.querySelectorAll("[data-count-to]") : counterEls;
        var posInGroup = cIdx;
        for (var gIdx = 0; gIdx < cGroupEls.length; gIdx += 1) {
          if (cGroupEls[gIdx] === cEl) {
            posInGroup = gIdx;
            break;
          }
        }
        counterDelays.push((posInGroup % 4) * 90);
      }

      if (!reducedMotion && "IntersectionObserver" in window) {
        var counterObserver = new IntersectionObserver(
          function (entries, obs) {
            for (var i = 0; i < entries.length; i += 1) {
              if (entries[i].isIntersecting) {
                var targetEl = entries[i].target;
                var delayVal = Number(targetEl.getAttribute("data-count-delay") || "0");
                animateCounter(targetEl, delayVal);
                obs.unobserve(targetEl);
              }
            }
          },
          { threshold: 0.25 }
        );
        for (var oIdx = 0; oIdx < counterEls.length; oIdx += 1) {
          counterEls[oIdx].setAttribute("data-count-delay", String(counterDelays[oIdx]));
          counterObserver.observe(counterEls[oIdx]);
        }
      } else {
        for (var dDirect = 0; dDirect < counterEls.length; dDirect += 1) {
          animateCounter(counterEls[dDirect], 0);
        }
      }
    }
  } catch (err) {}
})();
