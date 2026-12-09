(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || { profile: {} };
  const state = {
    theme: "light",
    qrUrl: "",
    qrColor: "#0f2942",
    qrEc: "M",
    qrCaption: "Scan for Portfolio"
  };

  function isLocalEnvironment() {
    const proto = window.location.protocol;
    const host = window.location.hostname;
    return proto === "file:" || host === "localhost" || host === "127.0.0.1" || host === "";
  }

  function resolveHostedProfileUrl() {
    // Strip qr-generator.html so the QR always points to the root profile page (index.html)
    const clean = window.location.href.split("#")[0].split("?")[0];
    return clean.replace(/qr-generator\.html$/i, "");
  }

  function getDefaultProfileUrl() {
    if (data.profile && data.profile.publicUrl && data.profile.publicUrl.trim()) {
      return data.profile.publicUrl.trim();
    }
    if (!isLocalEnvironment()) {
      return resolveHostedProfileUrl();
    }
    return "https://username.github.io/portfolio/";
  }

  function showToast(msg) {
    const el = document.getElementById("toastMsg");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function renderQrPreviews() {
    const targetUrl = (state.qrUrl || getDefaultProfileUrl()).trim() || "https://username.github.io/portfolio/";

    try {
      const studioSvg = window.PortfolioQR.toSVG(targetUrl, {
        ecLevel: state.qrEc,
        fg: state.qrColor,
        bg: "#ffffff",
        margin: 3,
        sizePx: 230,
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
      document.getElementById("mockupQrMini").innerHTML = miniSvg;
    } catch (err) {
      document.getElementById("studioQrSvgWrap").textContent = "URL ยาวเกินกำหนด (รองรับ QR Version 1–10)";
    }

    document.getElementById("studioQrCaptionPreview").textContent = state.qrCaption || " ";
    document.getElementById("studioQrUrlTag").textContent = targetUrl;
  }

  function downloadQrPng() {
    const targetUrl = (state.qrUrl || getDefaultProfileUrl()).trim();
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
    showToast("ดาวน์โหลดไฟล์ QR PNG (1024px) เรียบร้อยแล้ว");
  }

  function downloadQrSvg() {
    const targetUrl = (state.qrUrl || getDefaultProfileUrl()).trim();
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
    showToast("ดาวน์โหลดไฟล์ QR SVG เรียบร้อยแล้ว");
  }

  function bindEvents() {
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", state.theme);
      document.getElementById("themeIconSun").classList.toggle("hidden", state.theme === "dark");
      document.getElementById("themeIconMoon").classList.toggle("hidden", state.theme === "light");
    });

    const urlInput = document.getElementById("qrUrlInput");
    urlInput.addEventListener("input", () => {
      state.qrUrl = urlInput.value.trim();
      renderQrPreviews();
    });

    document.getElementById("useProfileUrlBtn").addEventListener("click", () => {
      const profileUrl = resolveHostedProfileUrl();
      urlInput.value = profileUrl;
      state.qrUrl = profileUrl;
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
  }

  function init() {
    state.qrUrl = getDefaultProfileUrl();
    document.getElementById("qrUrlInput").value = state.qrUrl;

    if (isLocalEnvironment()) {
      document.getElementById("localUrlWarning").classList.remove("hidden");
    }

    bindEvents();
    renderQrPreviews();
  }

  init();
})();
