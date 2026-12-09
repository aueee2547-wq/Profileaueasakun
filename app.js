(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const state = {
    lang: "th",
    theme: "light",
    category: "all",
    qrUrl: "",
    qrColor: "#0f2942",
    qrEc: "M",
    qrCaption: "Scan for Portfolio"
  };

  const I18N = {
    th: {
      navSubtitle: "Mechatronics Portfolio",
      navProjects: "ผลงาน",
      navExperience: "ประสบการณ์",
      navSkills: "ทักษะ",
      navQr: "QR เรซูเม่",
      navQrCta: "สร้าง QR ใส่เรซูเม่",
      heroBtnProjects: "ชมผลงานทั้งหมด",
      heroBtnQr: "ดาวน์โหลด QR Code เรซูเม่",
      heroBtnContact: "ช่องทางติดต่อ",
      heroCardLabel: "PORTFOLIO QR PASS",
      heroCardTitle: "สแกนเพื่อชมหน้าเว็บผลงาน",
      heroCardChip: "Mobile Ready",
      heroQrEdit: "ปรับแต่ง / ดาวน์โหลด QR",
      projectsKicker: "ENGINEERING PORTFOLIO",
      projectsTitle: "ผลงานและโครงงานวิศวกรรม",
      projectsDesc: "คลิกที่แต่ละการ์ดเพื่อดูรายละเอียดทางเทคนิค ผลการทดสอบ และเทคโนโลยีที่ใช้",
      expKicker: "EXPERIENCE",
      expTitle: "ประสบการณ์ฝึกงาน",
      eduKicker: "EDUCATION",
      eduTitle: "ประวัติการศึกษา",
      skillsKicker: "TECHNICAL STACK",
      skillsTitle: "ทักษะและความสามารถทางเทคนิค",
      qrKicker: "RESUME QR STUDIO",
      qrTitle: "QR Code สำหรับนำไปใส่ในเรซูเม่",
      qrDesc: "สร้างและดาวน์โหลด QR Code ความละเอียดสูง (PNG / SVG) สำหรับวางบนเรซูเม่ เพื่อให้ HR หรือหัวหน้างานสแกนเข้ามาดูผลงานนี้ได้ทันที",
      qrLocalWarnTitle: "คำแนะนำก่อนนำไปพิมพ์ลงเรซูเม่",
      qrLocalWarnBody:
        "ขณะนี้คุณกำลังเปิดไฟล์แบบออฟไลน์ในเครื่อง หากนำลิงก์เครื่องตัวเองไปทำ QR Code มือถือคนอื่นจะสแกนเปิดไม่ได้ — ให้นำไฟล์ในโฟลเดอร์นี้ขึ้น GitHub Pages ก่อน แล้วนำลิงก์ https://...github.io/... มาวางในช่องด้านล่าง (หรือเปิดผ่านลิงก์ GitHub Pages โดยตรง ระบบจะดึงลิงก์ให้อัตโนมัติ)",
      qrUrlLabel: "ลิงก์เว็บไซต์ผลงาน (URL ที่ต้องการให้สแกนเปิด)",
      qrUseCurrent: "ใช้ URL ปัจจุบัน",
      qrUrlHelp: "แนะนำให้ใช้ URL ที่สั้นและขึ้นต้นด้วย https:// เพื่อให้ง่ายต่อการสแกนแม้พิมพ์ขนาดเล็กบนกระดาษ A4",
      qrCaptionLabel: "ข้อความใต้ QR (บนไฟล์ PNG)",
      qrEcLabel: "ระดับความทนทาน (Error Correction)",
      qrColorLabel: "โทนสี QR Code",
      qrDownloadPng: "ดาวน์โหลด PNG (1024px)",
      qrDownloadSvg: "ดาวน์โหลด SVG",
      deployTitle: "วิธีเปิดใช้งาน GitHub Pages ฟรี (ไม่ต้องติดตั้ง Git)",
      deployStep1: "<strong>สร้าง Repository บน GitHub:</strong> เข้า <code>github.com/new</code> ตั้งชื่อ เช่น <code>portfolio</code> (เลือก Public) แล้วกด Create repository",
      deployStep2: "<strong>อัปโหลดไฟล์:</strong> กด <em>uploading an existing file</em> ลากไฟล์ทั้งหมดใน <code>portfolio-aueasakun</code> ไปวาง แล้วกด Commit changes",
      deployStep3: "<strong>เปิด GitHub Pages:</strong> เข้า <strong>Settings → Pages</strong> เลือก Source เป็น <code>Deploy from a branch</code> → <code>main</code> → <code>/ (root)</code> แล้วกด Save จากนั้นเปิดลิงก์ <code>https://username.github.io/portfolio/</code> เพื่อดาวน์โหลด QR Code ไปใส่เรซูเม่ได้เลย",
      mockupLabel: "ตัวอย่างเมื่อวางในมุมเรซูเม่",
      contactKicker: "CONTACT",
      contactTitle: "ติดต่อสอบถามหรือนัดสัมภาษณ์",
      contactDesc: "ยินดีรับโอกาสงานด้านวิศวกรรมเมคคาทรอนิกส์ ระบบอัตโนมัติ IoT และงานทดสอบอิเล็กทรอนิกส์",
      copyEmailBtn: "คัดลอกอีเมล",
      modalDetailsHeading: "รายละเอียดการดำเนินงาน",
      heroQrHintHosted: "สแกนด้วยกล้องมือถือเพื่อเปิดหน้าเว็บผลงานนี้ได้ทันที",
      heroQrHintLocal: "ตัวอย่างลิงก์สำหรับ QR — ใส่ลิงก์เว็บจริงของคุณในเมนู QR เรซูเม่ ด้านล่างก่อนดาวน์โหลด",
      copiedToast: "คัดลอกอีเมลเรียบร้อยแล้ว",
      pngDownloaded: "ดาวน์โหลดไฟล์ QR PNG เรียบร้อยแล้ว",
      svgDownloaded: "ดาวน์โหลดไฟล์ QR SVG เรียบร้อยแล้ว"
    },
    en: {
      navSubtitle: "Mechatronics Portfolio",
      navProjects: "Projects",
      navExperience: "Experience",
      navSkills: "Skills",
      navQr: "Resume QR",
      navQrCta: "Create Resume QR",
      heroBtnProjects: "Explore Projects",
      heroBtnQr: "Download Resume QR",
      heroBtnContact: "Contact Me",
      heroCardLabel: "PORTFOLIO QR PASS",
      heroCardTitle: "Scan to View Portfolio",
      heroCardChip: "Mobile Ready",
      heroQrEdit: "Customize / Download QR",
      projectsKicker: "ENGINEERING PORTFOLIO",
      projectsTitle: "Engineering Projects & Work",
      projectsDesc: "Click any card to inspect technical details, field test metrics, and tools used.",
      expKicker: "EXPERIENCE",
      expTitle: "Internship Experience",
      eduKicker: "EDUCATION",
      eduTitle: "Education",
      skillsKicker: "TECHNICAL STACK",
      skillsTitle: "Technical Skills & Capabilities",
      qrKicker: "RESUME QR STUDIO",
      qrTitle: "QR Code for Your Resume",
      qrDesc: "Generate and download a high-resolution PNG or vector SVG QR code ready to embed directly into your resume.",
      qrLocalWarnTitle: "Tip before printing on your resume",
      qrLocalWarnBody:
        "You are currently viewing this page locally. A local file:// or localhost link cannot be scanned by other people's phones — upload this folder to GitHub Pages first, then paste your live https://...github.io/... URL below (or open the live link directly).",
      qrUrlLabel: "Portfolio Website URL (Target link when scanned)",
      qrUseCurrent: "Use Current URL",
      qrUrlHelp: "Shorter https:// URLs create cleaner QR codes that scan reliably even at small print sizes on A4 paper.",
      qrCaptionLabel: "Caption under QR (PNG export)",
      qrEcLabel: "Error Correction Level",
      qrColorLabel: "QR Code Color",
      qrDownloadPng: "Download PNG (1024px)",
      qrDownloadSvg: "Download SVG",
      deployTitle: "Host Free on GitHub Pages (No Git CLI Required)",
      deployStep1: "<strong>Create Repo:</strong> Go to <code>github.com/new</code>, name it e.g. <code>portfolio</code> (Public), and click Create repository.",
      deployStep2: "<strong>Upload Files:</strong> Click <em>uploading an existing file</em>, drag all files from <code>portfolio-aueasakun</code>, and commit changes.",
      deployStep3: "<strong>Enable Pages:</strong> Open <strong>Settings → Pages</strong>, set Source to <code>Deploy from a branch</code> → <code>main</code> → <code>/ (root)</code>, click Save, then open your <code>https://username.github.io/portfolio/</code> link to download your QR code.",
      mockupLabel: "Resume Corner Preview",
      contactKicker: "CONTACT",
      contactTitle: "Get in Touch",
      contactDesc: "Open to opportunities in Mechatronics Engineering, Automation, IoT Systems, and Hardware Testing.",
      copyEmailBtn: "Copy Email",
      modalDetailsHeading: "Key Contributions & Implementation",
      heroQrHintHosted: "Scan with any phone camera to open this live portfolio.",
      heroQrHintLocal: "Preview URL — set your live https:// link in Resume QR Studio below before downloading.",
      copiedToast: "Email copied to clipboard",
      pngDownloaded: "QR Code PNG downloaded",
      svgDownloaded: "QR Code SVG downloaded"
    }
  };

  function isLocalEnvironment() {
    const proto = window.location.protocol;
    const host = window.location.hostname;
    return proto === "file:" || host === "localhost" || host === "127.0.0.1" || host === "";
  }

  function getDefaultQrUrl() {
    if (data.profile.publicUrl && data.profile.publicUrl.trim()) {
      return data.profile.publicUrl.trim();
    }
    if (!isLocalEnvironment()) {
      return window.location.href.split("#")[0];
    }
    return "https://username.github.io/portfolio/";
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function pick(obj, field) {
    const suffix = state.lang === "th" ? "Th" : "En";
    return obj[field + suffix] ?? obj[field] ?? "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function projectSvg(iconType) {
    if (iconType === "iot") {
      return `<svg class="project-svg-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.5">
        <rect x="24" y="24" width="32" height="32" rx="6" fill="rgba(255,255,255,0.12)"/>
        <rect x="33" y="33" width="14" height="14" rx="2"/>
        <path d="M32 14v10M40 14v10M48 14v10M32 56v10M40 56v10M48 56v10M14 32h10M14 40h10M14 48h10M56 32h10M56 40h10M56 48h10"/>
      </svg>`;
    }
    if (iconType === "automation") {
      return `<svg class="project-svg-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.5">
        <rect x="10" y="44" width="60" height="14" rx="7" fill="rgba(255,255,255,0.12)"/>
        <circle cx="20" cy="51" r="3" fill="currentColor"/>
        <circle cx="40" cy="51" r="3" fill="currentColor"/>
        <circle cx="60" cy="51" r="3" fill="currentColor"/>
        <rect x="22" y="28" width="12" height="14" rx="2"/>
        <path d="M50 18v20M44 26h12M48 18h4"/>
      </svg>`;
    }
    if (iconType === "testing") {
      return `<svg class="project-svg-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.5">
        <rect x="12" y="18" width="56" height="40" rx="6" fill="rgba(255,255,255,0.12)"/>
        <path d="M18 40h10l5-12 7 22 6-15 4 5h12" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M28 64h24"/>
      </svg>`;
    }
    return `<svg class="project-svg-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.5">
      <rect x="18" y="16" width="44" height="48" rx="6" fill="rgba(255,255,255,0.12)"/>
      <circle cx="40" cy="36" r="10"/>
      <path d="M40 21v4M40 47v4M25 36h4M51 36h4M28 54h24"/>
    </svg>`;
  }

  function showToast(msg) {
    const el = document.getElementById("toastMsg");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val.includes("<")) el.innerHTML = val;
      else el.textContent = val;
    });
    document.getElementById("langToggle").textContent = state.lang === "th" ? "EN" : "TH";
  }

  function renderProfile() {
    const p = data.profile;
    document.getElementById("brandInitials").textContent = p.initials;
    document.getElementById("brandName").textContent = p.nameEn;
    document.getElementById("availabilityText").textContent = pick(p, "availability");
    document.getElementById("heroName").textContent = p.nameEn;
    document.getElementById("heroRole").textContent = pick(p, "role");
    document.getElementById("heroTagline").textContent = pick(p, "tagline");
    document.getElementById("heroLocation").textContent = pick(p, "location");
    document.getElementById("heroBioMini").textContent = pick(p, "bio");
    const emailLink = document.getElementById("heroEmailLink");
    emailLink.textContent = p.email;
    emailLink.href = `mailto:${p.email}`;
  }

  function renderHighlights() {
    const grid = document.getElementById("highlightsGrid");
    grid.innerHTML = data.highlights
      .map((item) => {
        const val = state.lang === "en" && item.valueEn ? item.valueEn : item.value;
        return `<div class="highlight-item">
          <div class="highlight-value">${escapeHtml(val)}</div>
          <div class="highlight-label">${escapeHtml(pick(item, "label"))}</div>
        </div>`;
      })
      .join("");
  }

  function renderFilters() {
    const bar = document.getElementById("filterBar");
    bar.innerHTML = data.categories
      .map(
        (cat) => `<button type="button" class="filter-btn ${state.category === cat.id ? "active" : ""}" data-cat="${escapeHtml(cat.id)}">
          ${escapeHtml(pick(cat, "label"))}
        </button>`
      )
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat");
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    const items =
      state.category === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === state.category);

    grid.innerHTML = items
      .map((proj) => {
        const title = pick(proj, "title");
        const summary = pick(proj, "summary");
        const level = pick(proj, "level");
        const metricsHtml = (proj.metrics || [])
          .map(
            (m) => `<span class="metric-pill">${escapeHtml(pick(m, "label"))}: <strong>${escapeHtml(pick(m, "value"))}</strong></span>`
          )
          .join("");
        const tagsHtml = (proj.tags || [])
          .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
          .join("");

        const visualBg = `background: linear-gradient(135deg, #0f2942 0%, ${proj.accent || "#1d4ed8"} 100%)`;
        const imgHtml = proj.image
          ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(title)}" />`
          : "";

        return `<article class="project-card" data-id="${escapeHtml(proj.id)}" tabindex="0" role="button">
          <div class="project-visual" style="${visualBg}">
            ${imgHtml}
            <div class="project-visual-meta">
              <div class="project-visual-badge">${escapeHtml(level)}</div>
              <div class="project-visual-year">${escapeHtml(proj.year)}</div>
            </div>
            ${proj.image ? "" : projectSvg(proj.icon)}
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(title)}</h3>
            <p class="project-summary">${escapeHtml(summary)}</p>
            <div class="project-metrics">${metricsHtml}</div>
            <div class="project-tags">${tagsHtml}</div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.getAttribute("data-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openProjectModal(id) {
    const proj = data.projects.find((p) => p.id === id);
    if (!proj) return;

    const visual = document.getElementById("modalVisual");
    visual.style.background = `linear-gradient(135deg, #0f2942 0%, ${proj.accent || "#1d4ed8"} 100%)`;
    visual.innerHTML = proj.image
      ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(pick(proj, "title"))}" style="width:100%;height:100%;object-fit:cover;">`
      : projectSvg(proj.icon);

    document.getElementById("modalLevel").textContent = `${pick(proj, "level")} • ${proj.year}`;
    document.getElementById("modalTitle").textContent = pick(proj, "title");
    document.getElementById("modalSummary").textContent = pick(proj, "summary");

    document.getElementById("modalMetrics").innerHTML = (proj.metrics || [])
      .map(
        (m) => `<span class="metric-pill">${escapeHtml(pick(m, "label"))}: <strong>${escapeHtml(pick(m, "value"))}</strong></span>`
      )
      .join("");

    const details = state.lang === "th" ? proj.detailsTh : proj.detailsEn;
    document.getElementById("modalDetails").innerHTML = (details || [])
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    document.getElementById("modalTags").innerHTML = (proj.tags || [])
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join("");

    document.getElementById("projectModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    document.getElementById("projectModal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  function renderExperienceAndEducation() {
    const expList = document.getElementById("experienceList");
    expList.innerHTML = data.experience
      .map((item) => {
        const bullets = state.lang === "th" ? item.bulletsTh : item.bulletsEn;
        const org = state.lang === "en" && item.orgEn ? item.orgEn : item.org;
        return `<article class="timeline-card">
          <div class="timeline-head">
            <div class="timeline-role">${escapeHtml(pick(item, "role"))}</div>
            <div class="timeline-period">${escapeHtml(pick(item, "period"))}</div>
          </div>
          <div class="timeline-org">${escapeHtml(org)}</div>
          <ul class="bullet-list">
            ${bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </article>`;
      })
      .join("");

    const eduList = document.getElementById("educationList");
    eduList.innerHTML = data.education
      .map(
        (edu) => `<article class="edu-card">
          <div class="edu-degree">${escapeHtml(pick(edu, "degree"))}</div>
          <div class="edu-school">${escapeHtml(pick(edu, "school"))}</div>
          <div class="edu-meta">
            <span>${escapeHtml(edu.period)}</span>
            <span class="gpax-badge">GPAX ${escapeHtml(edu.gpax)}</span>
          </div>
        </article>`
      )
      .join("");
  }

  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    grid.innerHTML = data.skillGroups
      .map(
        (grp) => `<article class="skill-card">
          <h3>${escapeHtml(pick(grp, "title"))}</h3>
          <div class="skill-tags">
            ${grp.items.map((skill) => `<span class="skill-pill">${escapeHtml(skill)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderQrPreviews() {
    const targetUrl = (state.qrUrl || getDefaultQrUrl()).trim() || "https://username.github.io/portfolio/";

    try {
      const studioSvg = window.PortfolioQR.toSVG(targetUrl, {
        ecLevel: state.qrEc,
        fg: state.qrColor,
        bg: "#ffffff",
        margin: 3,
        sizePx: 230,
        rounded: true
      });
      const heroSvg = window.PortfolioQR.toSVG(targetUrl, {
        ecLevel: state.qrEc,
        fg: state.qrColor,
        bg: "#ffffff",
        margin: 2,
        sizePx: 116,
        rounded: true
      });
      const miniSvg = window.PortfolioQR.toSVG(targetUrl, {
        ecLevel: state.qrEc,
        fg: state.qrColor,
        bg: "#ffffff",
        margin: 2,
        sizePx: 48,
        rounded: false
      });

      document.getElementById("studioQrSvgWrap").innerHTML = studioSvg;
      document.getElementById("heroQrPreview").innerHTML = heroSvg;
      document.getElementById("mockupQrMini").innerHTML = miniSvg;
    } catch (err) {
      document.getElementById("studioQrSvgWrap").textContent = "URL too long";
    }

    document.getElementById("studioQrCaptionPreview").textContent = state.qrCaption || " ";
    document.getElementById("studioQrUrlTag").textContent = targetUrl;
    document.getElementById("heroQrUrlDisplay").textContent = targetUrl;
    document.getElementById("heroQrHint").textContent = isLocalEnvironment() && targetUrl === "https://username.github.io/portfolio/"
      ? t("heroQrHintLocal")
      : t("heroQrHintHosted");
  }

  function downloadQrPng() {
    const targetUrl = (state.qrUrl || getDefaultQrUrl()).trim();
    if (!targetUrl) return;
    const canvas = document.getElementById("qrExportCanvas");
    window.PortfolioQR.drawToCanvas(canvas, targetUrl, {
      ecLevel: state.qrEc,
      fg: state.qrColor,
      bg: "#ffffff",
      margin: 4,
      pixelSize: 1024,
      caption: state.qrCaption.trim()
    });
    const link = document.createElement("a");
    link.download = "portfolio-qr-aueasakun.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast(t("pngDownloaded"));
  }

  function downloadQrSvg() {
    const targetUrl = (state.qrUrl || getDefaultQrUrl()).trim();
    if (!targetUrl) return;
    const svg = window.PortfolioQR.toSVG(targetUrl, {
      ecLevel: state.qrEc,
      fg: state.qrColor,
      bg: "#ffffff",
      margin: 4,
      sizePx: 512,
      rounded: true
    });
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = "portfolio-qr-aueasakun.svg";
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t("svgDownloaded"));
  }

  function bindEvents() {
    // Language toggle
    document.getElementById("langToggle").addEventListener("click", () => {
      state.lang = state.lang === "th" ? "en" : "th";
      renderAll();
    });

    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", state.theme);
      document.getElementById("themeIconSun").classList.toggle("hidden", state.theme === "dark");
      document.getElementById("themeIconMoon").classList.toggle("hidden", state.theme === "light");
    });

    // Modal close
    document.getElementById("modalCloseBtn").addEventListener("click", closeProjectModal);
    document.getElementById("projectModal").addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });

    // QR controls
    const urlInput = document.getElementById("qrUrlInput");
    urlInput.addEventListener("input", () => {
      state.qrUrl = urlInput.value.trim();
      renderQrPreviews();
    });

    document.getElementById("useCurrentUrlBtn").addEventListener("click", () => {
      const current = window.location.href.split("#")[0];
      urlInput.value = current;
      state.qrUrl = current;
      renderQrPreviews();
    });

    const captionInput = document.getElementById("qrCaptionInput");
    captionInput.addEventListener("input", () => {
      state.qrCaption = captionInput.value;
      renderQrPreviews();
    });

    document.getElementById("qrEcSelect").addEventListener("change", (e) => {
      state.qrEc = e.target.value;
      renderQrPreviews();
    });

    document.querySelectorAll("#qrColorPresets .color-dot").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#qrColorPresets .color-dot").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.qrColor = btn.getAttribute("data-color");
        renderQrPreviews();
      });
    });

    document.getElementById("downloadPngBtn").addEventListener("click", downloadQrPng);
    document.getElementById("downloadSvgBtn").addEventListener("click", downloadQrSvg);

    // Copy email
    document.getElementById("copyContactBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(data.profile.email);
        showToast(t("copiedToast"));
      } catch {
        showToast(data.profile.email);
      }
    });
  }

  function renderAll() {
    applyStaticTranslations();
    renderProfile();
    renderHighlights();
    renderFilters();
    renderProjects();
    renderExperienceAndEducation();
    renderSkills();
    renderQrPreviews();
  }

  function init() {
    document.getElementById("footerYear").textContent = new Date().getFullYear();
    state.qrUrl = getDefaultQrUrl();
    document.getElementById("qrUrlInput").value = state.qrUrl;

    if (isLocalEnvironment()) {
      document.getElementById("localUrlWarning").classList.remove("hidden");
    }

    bindEvents();
    renderAll();
  }

  init();
})();
