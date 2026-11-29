(() => {
  const { chapters, diagrams, slides } = window.eduDeck;
  const ui = {
    home: "回到封面", chapterNav: "汇报章节", outline: "目录", outlineTitle: "汇报目录",
    close: "关闭", hint: "← → 翻页 · F 全屏", fullscreen: "全屏", exitFull: "退出全屏",
    previous: "← 上一页", next: "下一页 →", college: "华中科技大学计算机科学与技术学院",
    start: "开始演示", recording: "录屏", screenshot: "截图", policy: "教育部文件 ↗", enlarge: "放大技术图",
    codeLabel: "有序数组 · 查找第一个 ≥ 4 的位置", tabs: "演示片段", technology: "技术设计 →"
  };
  document.querySelectorAll("[data-ui]").forEach(element => {
    element.textContent = ui[element.dataset.ui];
  });
  document.querySelector(".brand").setAttribute("aria-label", ui.home);
  document.querySelector("#chapters").setAttribute("aria-label", ui.chapterNav);
  const stage = document.querySelector("#deck");
  const slide = document.querySelector("#slide");
  const menu = document.querySelector("#outline");
  const figureDialog = document.querySelector("#figure-dialog");
  const position = document.querySelector("#position");
  const progress = document.querySelector("#progress");
  const previous = document.querySelector("#previous");
  const next = document.querySelector("#next");
  const full = document.querySelector("#fullscreen");
  const pageDirectory = document.querySelector("#page-directory");
  const selected = new Map();
  const studentView = new Set();
  const timestamps = new Map();
  const selectedRecord = new Map();
  let current = 0;
  let mediaKey = "";
  let figureLanguage = "zh";
  let stopOpening = () => {};

  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const figure = (name) => "assets/figures/" + name + ".png";
  const media = (name) => "assets/media/" + name;
  const pad = (value) => String(value).padStart(2, "0");

  function jumpButton(id, label, extra = "") {
    return "<button type='button' class='jump' data-jump='" + esc(id) + "'><strong>" +
      esc(label) + "</strong>" + (extra ? "<small>" + esc(extra) + "</small>" : "") +
      "<span aria-hidden='true'>↗</span></button>";
  }

  function title(page) {
    return "<div class='slide-head'><div class='section-label'>" + esc(page.label) +
      "</div><h1 id='slide-title' tabindex='-1'>" + esc(page.title) + "</h1><p>" +
      esc(page.subtitle) + "</p></div>";
  }

  function video(src, poster, label) {
    return "<video controls playsinline preload='none' poster='" + media(poster) +
      "' src='" + media(src) + "' aria-label='" + esc(label) + "'></video>";
  }

  function cards(items) {
    return items.map(([label, heading, description]) =>
      "<article class='card'><span class='section-label'>" + esc(label) +
      "</span><h2>" + esc(heading) + "</h2><p>" + esc(description) + "</p></article>"
    ).join("");
  }

  function diagram(page) {
    const [first, second, third, caption] = diagrams[page.figure][figureLanguage];
    const languages = [["zh", "中文图"], ["en", "英文图"]].map(([key, label]) =>
      "<button type='button' data-language='" + key + "' aria-pressed='" +
      (figureLanguage === key) + "' aria-label='" + (key === "zh" ? "中文技术图" : "English technical figure") + "'>" + label + "</button>"
    ).join("");
    const file = figure(page.figure + "-research-" + figureLanguage);
    return "<figure class='research-figure'><div class='diagram-top'>" +
      "<span>科研配图</span><div class='diagram-languages'>" + languages +
      "<button type='button' data-enlarge>" + esc(ui.enlarge) + "</button>" +
      "<a href='" + file + "' download>保存 PNG</a></div></div><img lang='" + figureLanguage + "' alt='" +
      esc([first, second, third].map(([name, detail]) => name + " · " + detail).join(" / ")) + "' src='" +
      file + "'><figcaption><span lang='" + figureLanguage + "'>" + esc(caption) + "</span>" +
      (page.source ? "<small>" + esc(page.source) + "</small>" : "") + "</figcaption></figure>";
  }

  function showOpening(page) {
    const frame = slide.querySelector(".opening-grid");
    const tabs = [...frame.querySelectorAll("[data-scene]")];
    const picture = frame.querySelector(".opening-media img");
    const heading = frame.querySelector(".opening-copy h2");
    const description = frame.querySelector(".opening-copy p");
    const site = frame.querySelector(".opening-site");
    const campus = frame.querySelector(".opening-campus");
    const jump = frame.querySelector(".opening-jump");
    const pause = frame.querySelector(".opening-pause");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let index = 0;
    let isPaused = reducedMotion.matches;
    let timer;

    function select(selectedIndex) {
      index = selectedIndex;
      const scene = page.scenes[index];
      picture.src = media(scene.poster);
      picture.alt = scene.label + "的界面";
      heading.textContent = scene.heading;
      description.textContent = scene.description;
      site.href = scene.url;
      site.textContent = scene.linkLabel + " ↗";
      campus.hidden = !scene.campusUrl;
      if (scene.campusUrl) campus.href = scene.campusUrl;
      jump.dataset.jump = scene.jump;
      jump.textContent = scene.jumpLabel + " →";
      for (const [tabIndex, tab] of tabs.entries()) {
        tab.setAttribute("aria-selected", String(tabIndex === index));
        tab.tabIndex = tabIndex === index ? 0 : -1;
      }
      frame.querySelector("#opening-panel").setAttribute("aria-labelledby", tabs[index].id);
    }

    function schedule() {
      clearTimeout(timer);
      if (!frame.isConnected || isPaused || document.hidden || frame.matches(":hover, :focus-within")) return;
      timer = setTimeout(() => {
        select((index + 1) % tabs.length);
        schedule();
      }, 6200);
    }

    function updatePause() {
      pause.textContent = isPaused ? "继续轮播" : "暂停轮播";
      schedule();
    }

    tabs.forEach((tab, tabIndex) => tab.addEventListener("click", () => {
      select(tabIndex);
      schedule();
    }));
    frame.querySelector(".opening-tabs").addEventListener("keydown", (event) => {
      const target = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0, End: tabs.length - 1
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      event.stopPropagation();
      select(target);
      tabs[target].focus({ preventScroll: true });
    });
    pause.addEventListener("click", () => {
      isPaused = !isPaused;
      updatePause();
    });
    for (const event of ["pointerenter", "pointerleave", "focusin"]) frame.addEventListener(event, schedule);
    frame.addEventListener("focusout", () => queueMicrotask(schedule));
    document.addEventListener("visibilitychange", schedule);
    select(0);
    updatePause();
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }

  const layouts = {
    cover(page) {
      return "<div class='cover-art' aria-hidden='true'><img src='" + figure(page.artwork) +
        "' alt=''></div><div class='cover-copy'><img class='college-lockup' src='assets/brand/college-lockup.png' alt='" + esc(ui.college) + "'><h1 id='slide-title' tabindex='-1'>" +
        esc(page.title) + "</h1><h2>" + esc(page.statement) + "</h2><p>" + esc(page.subtitle) +
        "</p><ul class='cover-points'>" + page.bullets.map((item) => "<li>" + esc(item) + "</li>").join("") +
        "</ul><button class='primary start' type='button' data-jump='opening'>" + esc(ui.start) + " <span>→</span></button></div>";
    },
    opening(page) {
      const tabs = page.scenes.map((scene, index) => "<button type='button' role='tab' id='scene-" +
        index + "' data-scene aria-controls='opening-panel'>" + esc(scene.label) + "</button>").join("");
      return title(page) + "<section class='opening-grid' aria-label='平台开场演示'>" +
        "<div class='opening-controls'><div class='opening-tabs' role='tablist' aria-label='体验场景'>" + tabs +
        "</div><button class='opening-pause' type='button'></button></div>" +
        "<div id='opening-panel' role='tabpanel'><div class='opening-media viewer'><img alt=''></div>" +
        "<div class='opening-copy'><h2></h2><p></p><div class='opening-links'>" +
        "<a class='opening-site' target='_blank' rel='noopener noreferrer'></a>" +
        "<a class='opening-campus' target='_blank' rel='noopener noreferrer' hidden>进入工作台（校园网） ↗</a>" +
        "<button class='opening-jump' type='button'></button></div></div></div></section>";
    },
    policy(page) {
      return title(page) + "<div class='policy-grid'>" + page.cards.map(([label, heading, desc, url]) =>
        "<article class='policy-card'><span class='section-label'>" + esc(label) + "</span><h2>" +
        esc(heading) + "</h2><p>" + esc(desc) + "</p><a href='" + esc(url) +
        "' target='_blank' rel='noopener noreferrer'>" + esc(ui.policy) + "</a></article>"
      ).join("") + "</div><div class='policy-foot'>" + esc(page.foot) + "</div>";
    },
    challenge(page) {
      return title(page) + "<div class='challenge-grid'><figure class='story-figure'>" +
        "<img src='" + figure(page.artwork) + "' alt='" + esc(page.alt) + "'>" +
        "<figcaption>" + esc(ui.codeLabel) + " <code>[1, 2, 4, 4, 7]</code></figcaption>" +
        "</figure><div class='challenge-cards'>" + cards(page.steps) +
        "</div></div><p class='note-line'>" + esc(page.footer) + "</p>";
    },
    story(page) {
      return title(page) + "<div class='story-grid'><figure class='story-figure'>" +
        "<img src='" + figure(page.artwork) + "' alt='" + esc(page.alt) +
        "'></figure><div class='challenge-cards'>" + cards(page.cards) + "</div></div>";
    },
    tech(page) {
      return title(page) + "<div class='tech-grid'>" + diagram(page) +
        "<div class='tech-cards'>" + cards(page.cards) + "</div></div>";
    },
    evidence(page) {
      const shots = page.shots.map(([file, caption]) =>
        "<figure><img src='" + media(file) + "' alt='" + esc(caption) + "'><figcaption>" +
        esc(caption) + "</figcaption></figure>").join("");
      return title(page) + "<div class='evidence-grid'><div class='evidence-shots" + (page.sideBySide ? " evidence-pair" : "") + "'>" + shots +
        "</div><div class='evidence-copy'>" + cards(page.cards) + "<nav class='evidence-actions'>" +
        page.actions.map(([id, label]) => "<button class='tech-jump' type='button' data-jump='" +
          esc(id) + "'>" + esc(label) + " →</button>").join("") + "</nav></div></div>";
    },
    records(page) {
      const active = page.records.find(record => record.id === selectedRecord.get(page.id)) ?? page.records[0];
      const groups = [...new Set(page.records.map(record => record.group))];
      const tabs = groups.map(group => "<button type='button' data-record-group='" + esc(group) +
        "' aria-pressed='" + (group === active.group) + "'>" + esc(group) + "</button>").join("");
      const options = page.records.filter(record => record.group === active.group).map(record =>
        "<option value='" + esc(record.id) + "'" + (record === active ? " selected" : "") + ">" +
        esc(record.title) + "</option>").join("");
      const proof = active.shot ?
        "<figure><img class='record-shot' src='" + media(active.shot) + "' alt='" + esc(active.title) + "'></figure>" : "";
      return title(page) + "<div class='demo-grid'><div class='tabs' role='group' aria-label='复测分类'>" + tabs +
        "</div><section class='record-panel'><div class='record-toolbar'><label for='record-selection'>用例</label>" +
        "<select id='record-selection'>" + options + "</select></div><div tabindex='0' class='record-detail' aria-label='复测详情'>" +
        "<h2>" + esc(active.title) + "</h2>" +
        (active.marker ? "<p class='record-marker'>" + esc(active.marker) + "</p>" : "") +
        (active.input ? "<h3>输入或操作</h3><p>" + esc(active.input) + "</p>" : "") +
        "<h3>观察结果</h3><p>" + esc(active.output) + "</p>" +
        (active.code ? "<pre>" + esc(active.code) + "</pre>" : "") + proof + "</div></section></div>";
    },
    "feature-cover"(page) {
      const demoPage = slides.find(item => item.id === page.demo);
      const [lead, emphasis] = page.title.split("\n");
      const entries = page.demoPages
        ? page.demoPages.map(([id, label, detail]) => [id, label, detail, 0])
        : demoPage.items.map(([, label, file], index) => [demoPage.id, label, file ? ui.recording : ui.screenshot, index]);
      const links = entries.map(([id, label, detail, index]) =>
        "<button type='button' class='feature-link' data-jump='" + esc(id) +
        "' data-clip-jump='" + index + "'><strong>" + esc(label) +
        "</strong><small>" + esc(detail) +
        "</small><span aria-hidden='true'>↗</span></button>"
      ).join("");
      return "<div class='feature-intro'><span class='section-label'>" + esc(page.name) +
        "</span><h1 id='slide-title' tabindex='-1'>" + esc(lead) + "<br><em>" + esc(emphasis) +
        "</em></h1><p>" + esc(page.subtitle) +
        "</p><div class='feature-actions'><button type='button' class='primary' data-jump='" +
        demoPage.id + "' data-clip-jump='0'>开始演示 →</button><button type='button' data-jump='" + demoPage.id +
        "-tech'>查看技术设计 ↗</button></div></div><div class='feature-preview'><figure class='feature-still'>" +
        "<img src='" + media(page.poster) + "' alt='" + esc(page.alt) + "'></figure>" +
        "<nav class='feature-links' aria-label='" + esc(page.name) + "的演示片段'>" + links + "</nav></div>";
    },
    demo(page) {
      const index = selected.get(page.id) ?? 0;
      const [, , src, poster, heading, description, details, companion] = page.items[index];
      const showStudent = companion && studentView.has(page.id + "/" + index);
      const [activePoster, activeHeading, activeDescription] = showStudent ? companion : [poster, heading, description];
      const techPage = slides.find((item) => item.id === (page.tech ?? page.id + "-tech"));
      const tabs = page.items.map(([, label], key) =>
        "<button type='button' role='tab' id='clip-" + key + "' aria-controls='clip-panel' " +
        "aria-selected='" + (key === index) + "' tabindex='" + (key === index ? 0 : -1) +
        "' data-demo='" + key + "'>" + esc(label) + "</button>"
      ).join("");
      const visual = src && !showStudent ? video(src, poster, heading) :
        "<img class='demo-still' src='" + media(activePoster) + "' alt='" + esc(activeHeading) + "'>";
      const viewport = page.longShots
        ? "<div class='viewer long-shot' tabindex='0' aria-label='完整对话，可向下滚动'>" + visual + "</div>"
        : "<div class='viewer'>" + visual + "</div>";
      const readControls = page.longShots
        ? "<div class='shot-controls'><button class='tech-jump' type='button' data-zoom-shot aria-pressed='false'>放大原图</button>" +
          "<a href='" + media(activePoster) + "' target='_blank' rel='noopener'>打开原图 ↗</a></div>"
        : page.zoomStills && !src
          ? "<button class='tech-jump' data-enlarge='still' type='button'>放大原图 ↗</button>"
          : "";
      const cues = src && page.videoCues ? "<div class='video-cues' role='group' aria-label='录屏章节'>" +
        page.videoCues.map(([seconds, label]) => "<button type='button' data-cue='" + seconds + "'>" +
          "<span>" + pad(Math.floor(seconds / 60)) + ":" + pad(seconds % 60) + "</span>" + esc(label) + "</button>").join("") + "</div>" : "";
      const sides = companion ? "<div class='demo-sides' role='group' aria-label='选择教师端或学生端'>" +
        "<button type='button' data-demo-side='teacher' aria-pressed='" + !showStudent + "'>教师端录屏</button>" +
        "<button type='button' data-demo-side='student' aria-pressed='" + Boolean(showStudent) + "'>学生端截图</button></div>" : "";
      const notes = details.length ? "<ul class='demo-notes' aria-label='核心设计'>" +
        details.map(([label, detail]) => "<li><strong>" + esc(label) + "</strong><p>" +
          esc(detail) + "</p></li>").join("") + "</ul>" : "";
      return title(page) + "<div class='demo-grid'><aside><div class='tabs' role='tablist' " +
        "aria-orientation='vertical' aria-label='" + esc(ui.tabs) + "'>" + tabs +
        "</div></aside><div class='demo-panel' id='clip-panel' role='tabpanel' aria-labelledby='clip-" + index +
        "'><div class='demo-content'>" + viewport + "<div class='demo-copy'>" + sides + "<h2>" + esc(activeHeading) +
        "</h2><p>" + esc(activeDescription) + "</p>" + cues + readControls +
        (techPage ? "<button type='button' class='tech-jump' data-jump='" + techPage.id + "'>" + esc(ui.technology) + "</button>" : "") +
        "</div></div>" + notes + "</div></div>";
    },
    roadmap(page) {
      return title(page) + "<div class='roadmap-grid'>" + cards(page.phases) +
        "</div><p class='note-line'>" + esc(page.line) + "</p>";
    },
    roles(page) {
      return title(page) + "<div class='role-grid'>" + cards(page.cards) + "</div>";
    },
    closing(page) {
      return "<div class='closing-art' aria-hidden='true'><img src='" + figure("hero") +
        "' alt=''></div><div class='closing-copy'>" + title(page) + "<div class='closing-links'>" +
        page.actions.map((action) => jumpButton(...action)).join("") + "</div></div>";
    }
  };

  function storePlayback() {
    const videoElement = slide.querySelector("video");
    if (!videoElement) return;
    if (Number.isFinite(videoElement.currentTime) && videoElement.currentTime > 0) {
      timestamps.set(mediaKey, videoElement.currentTime);
    }
    videoElement.pause();
  }

  function render(focusTitle = false) {
    const page = slides[current];
    storePlayback();
    stopOpening();
    stopOpening = () => {};
    mediaKey = page.id + "/" + (selected.get(page.id) ?? 0);
    slide.className = "slide " + page.type;
    slide.innerHTML = layouts[page.type](page);
    if (page.type === "opening") stopOpening = showOpening(page);
    const videoElement = slide.querySelector("video");
    const time = timestamps.get(mediaKey);
    if (videoElement && time > 0) {
      videoElement.preload = "metadata";
      videoElement.addEventListener("loadedmetadata", () => {
        if (!videoElement.dataset.explicitSeek && time < videoElement.duration) videoElement.currentTime = time;
      }, { once: true });
    }
    document.querySelectorAll("[data-chapter]").forEach((button) => {
      button.setAttribute("aria-current", button.dataset.chapter === page.chapter ? "true" : "false");
    });
    document.querySelectorAll(".outline-list [data-jump]").forEach((button) => {
      button.setAttribute("aria-current", button.dataset.jump === page.id ? "page" : "false");
    });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    progress.style.width = ((current + 1) / slides.length * 100) + "%";
    position.textContent = pad(current + 1) + " / " + pad(slides.length);
    pageDirectory.value = page.id;
    document.title = page.label + " · MAIR·EduNexus";
    if (focusTitle) document.querySelector("#slide-title").focus({ preventScroll: true });
  }

  function navigate(index, focusTitle = true, useHistory = true) {
    if (index < 0 || index >= slides.length || index === current) return;
    current = index;
    if (useHistory) {
      try {
        history.pushState(null, "", "#" + slides[current].id);
      } catch {
        location.hash = slides[current].id;
      }
    }
    render(focusTitle);
  }

  function chooseDemo(index) {
    const page = slides[current];
    if (index < 0 || index >= page.items.length || (selected.get(page.id) ?? 0) === index) return;
    selected.set(page.id, index);
    render();
    slide.querySelector("[data-demo='" + index + "']").focus({ preventScroll: true });
  }

  const indexOf = (id) => slides.findIndex((page) => page.id === id);
  const followHash = () => navigate(Math.max(0, indexOf(location.hash.slice(1))), false, false);

  document.querySelector("#chapters").innerHTML = chapters.map(([id, label]) => {
    const first = slides.find((page) => page.chapter === id);
    return "<button type='button' data-chapter='" + id + "' data-jump='" + first.id + "'>" +
      esc(label) + "</button>";
  }).join("");
  document.querySelector("#outline-list").innerHTML = chapters.map(([id, label]) =>
    "<section><h3>" + esc(label) + "</h3>" + slides.flatMap((page, index) =>
      page.chapter === id ? ["<button type='button' data-jump='" + page.id + "'><span>" +
        pad(index + 1) + "</span>" + esc(page.label) + "</button>"] : []
    ).join("") + "</section>"
  ).join("");
  pageDirectory.innerHTML = chapters.map(([id, label]) =>
    "<optgroup label='" + esc(label) + "'>" + slides.flatMap((page, index) =>
      page.chapter === id ? ["<option value='" + esc(page.id) + "'>" +
        pad(index + 1) + " · " + esc(page.label) + "</option>"] : []
    ).join("") + "</optgroup>"
  ).join("");
  pageDirectory.addEventListener("change", () => navigate(indexOf(pageDirectory.value), false));
  slide.addEventListener("change", event => {
    if (event.target.id !== "record-selection") return;
    selectedRecord.set(slides[current].id, event.target.value);
    render();
    slide.querySelector("#record-selection").focus({ preventScroll: true });
  });

  document.addEventListener("click", (event) => {
    const jump = event.target.closest("[data-jump]");
    const demo = event.target.closest("[data-demo]");
    const side = event.target.closest("[data-demo-side]");
    const language = event.target.closest("[data-language]");
    const group = event.target.closest("[data-record-group]");
    const zoom = event.target.closest("[data-zoom-shot]");
    const cue = event.target.closest("[data-cue]");
    if (jump) {
      if (menu.open) menu.close();
      if (jump.dataset.clipJump !== undefined) {
        selected.set(jump.dataset.jump, Number(jump.dataset.clipJump));
      }
      navigate(indexOf(jump.dataset.jump));
    }
    if (demo) chooseDemo(Number(demo.dataset.demo));
    if (group && group.getAttribute("aria-pressed") !== "true") {
      const page = slides[current];
      selectedRecord.set(page.id, page.records.find(record => record.group === group.dataset.recordGroup).id);
      render();
      Array.from(slide.querySelectorAll("[data-record-group]"))
        .find(button => button.dataset.recordGroup === group.dataset.recordGroup)
        .focus({ preventScroll: true });
    }
    if (zoom) {
      const enlarged = slide.querySelector(".long-shot").classList.toggle("is-zoomed");
      zoom.setAttribute("aria-pressed", String(enlarged));
      zoom.textContent = enlarged ? "适应宽度" : "放大原图";
    }
    if (cue) {
      const currentVideo = slide.querySelector("video");
      currentVideo.dataset.explicitSeek = "true";
      currentVideo.currentTime = Number(cue.dataset.cue);
      void currentVideo.play().catch(() => {});
    }
    if (side && side.getAttribute("aria-pressed") !== "true") {
      const key = slides[current].id + "/" + (selected.get(slides[current].id) ?? 0);
      if (side.dataset.demoSide === "student") studentView.add(key);
      else studentView.delete(key);
      render();
      slide.querySelector("[data-demo-side='" + side.dataset.demoSide + "']").focus({ preventScroll: true });
    }
    if (language && figureLanguage !== language.dataset.language) {
      figureLanguage = language.dataset.language;
      slide.querySelector(".research-figure").outerHTML = diagram(slides[current]);
      slide.querySelector("[data-language='" + figureLanguage + "']").focus({ preventScroll: true });
    }
    const enlarge = event.target.closest("[data-enlarge]");
    if (enlarge) {
      const preview = slide.querySelector(enlarge.dataset.enlarge === "still" ? ".demo-still" : ".research-figure img");
      const detail = document.querySelector("#figure-detail");
      detail.src = preview.src;
      detail.alt = preview.alt;
      document.querySelector("#figure-title").textContent = slides[current].label;
      figureDialog.showModal();
    }
  });
  document.querySelector("#outline-open").addEventListener("click", () => menu.showModal());
  document.querySelector("#outline-close").addEventListener("click", () => menu.close());
  document.querySelector("#figure-close").addEventListener("click", () => figureDialog.close());
  previous.addEventListener("click", () => navigate(current - 1));
  next.addEventListener("click", () => navigate(current + 1));
  function toggleFullscreen() {
    const transition = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    transition?.catch(() => {});
  }
  full.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", () => {
    full.textContent = document.fullscreenElement ? ui.exitFull : ui.fullscreen;
  });
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || menu.open || figureDialog.open ||
        event.target.closest("video, input, textarea, select, .long-shot, .record-detail, [contenteditable]")) return;
    const tab = event.target.closest("[data-demo]");
    if (tab && ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      const count = slides[current].items.length;
      const active = Number(tab.dataset.demo);
      const target = { ArrowDown: (active + 1) % count, ArrowUp: (active - 1 + count) % count, Home: 0, End: count - 1 }[event.key];
      event.preventDefault();
      chooseDemo(target);
      return;
    }
    const key = event.key.toLowerCase();
    if (["arrowright", "pagedown", "arrowleft", "pageup", "home", "end", "f", "g"].includes(key)) event.preventDefault();
    if (key === "arrowright" || key === "pagedown") navigate(current + 1);
    if (key === "arrowleft" || key === "pageup") navigate(current - 1);
    if (key === "home") navigate(0);
    if (key === "end") navigate(slides.length - 1);
    if (key === "f") toggleFullscreen();
    if (key === "g") menu.showModal();
  });
  window.addEventListener("popstate", followHash);
  window.addEventListener("hashchange", followHash);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) storePlayback();
  });
  const resize = () => stage.style.setProperty("--scale", Math.min(innerWidth / 1600, innerHeight / 900));
  window.addEventListener("resize", resize);
  resize();
  current = Math.max(0, indexOf(location.hash.slice(1)));
  render();
})();
