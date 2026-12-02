(function () {
  const CHAPTERS = [
    { id: "01", file: "01-stack-heap-memory.html", short: "01 栈与堆", title: "栈、堆与内存布局", book: "第 3 章" },
    { id: "02", file: "02-ownership-move-copy.html", short: "02 所有权", title: "所有权、Move 与 Copy", book: "第 4 章" },
    { id: "03", file: "03-borrowing-references.html", short: "03 借用", title: "借用与读写锁规则", book: "第 5 章" },
    { id: "04", file: "04-lifetimes.html", short: "04 生命周期", title: "生命周期 'a 与区间证明", book: "第 5 章" },
    { id: "05", file: "05-enums-option-result.html", short: "05 枚举/错误", title: "ADT、Option 与 Result", book: "第 7、10 章" },
    { id: "06", file: "06-traits-generics-dispatch.html", short: "06 Trait", title: "Trait、单态化与 dyn 胖指针", book: "第 11 章" },
    { id: "07", file: "07-closures-iterators.html", short: "07 闭包/迭代", title: "闭包 Fn 体系与惰性迭代器", book: "第 14、15 章" },
    { id: "08", file: "08-concurrency-async.html", short: "08 并发/异步", title: "Send/Sync 与 Future 状态机", book: "第 19、20 章" }
  ];

  const STORAGE_KEY = "dive_in_rust_progress_v1";

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function setProgress(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function isDone(id) {
    return !!getProgress()[id];
  }

  function toggleDone(id) {
    const p = getProgress();
    p[id] = !p[id];
    setProgress(p);
    return p[id];
  }

  function initPage(currentId) {
    const navMount = document.getElementById("top-nav-mount");
    const progress = getProgress();

    if (navMount) {
      const pills = CHAPTERS.map((ch) => {
        const cls = ["nav-pill"];
        if (ch.id === currentId) cls.push("active");
        if (progress[ch.id]) cls.push("done");
        return `<a class="${cls.join(" ")}" href="${ch.file}" title="${ch.title}（${ch.book}）">${ch.short}</a>`;
      }).join("");

      navMount.innerHTML = `
        <header class="top-nav">
          <div class="top-nav-inner">
            <a class="brand" href="index.html">
              <span class="brand-badge">Rs</span>
              <span>Rust 核心概念可视化 · 前端转型指南</span>
            </a>
            <nav class="nav-pills">${pills}</nav>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById("footer-nav-mount");
    if (footerMount && currentId) {
      const idx = CHAPTERS.findIndex((c) => c.id === currentId);
      const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
      const next = idx >= 0 && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
      const done = isDone(currentId);

      footerMount.innerHTML = `
        <div class="footer-nav">
          <div>
            ${prev ? `<a class="btn" href="${prev.file}">← 上一课：${prev.short}</a>` : `<a class="btn" href="index.html">← 返回路线图</a>`}
          </div>
          <button id="mark-done-btn" class="btn ${done ? "ok-active" : ""}">
            ${done ? "✓ 已掌握本核心概念（点击取消）" : "○ 标记为已掌握"}
          </button>
          <div>
            ${next ? `<a class="btn primary" href="${next.file}">下一课：${next.short} →</a>` : `<a class="btn primary" href="index.html">回到学习总览 →</a>`}
          </div>
        </div>
      `;

      const doneBtn = document.getElementById("mark-done-btn");
      if (doneBtn) {
        doneBtn.addEventListener("click", () => {
          const nowDone = toggleDone(currentId);
          doneBtn.className = "btn " + (nowDone ? "ok-active" : "");
          doneBtn.textContent = nowDone ? "✓ 已掌握本核心概念（点击取消）" : "○ 标记为已掌握";
          initPage(currentId);
        });
      }
    }
  }

  window.RustViz = {
    CHAPTERS,
    getProgress,
    isDone,
    toggleDone,
    initPage
  };
})();
