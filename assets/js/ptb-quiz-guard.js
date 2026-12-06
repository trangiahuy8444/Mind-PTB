/* Chế độ giám sát khi học sinh làm trắc nghiệm (Tab 3):
   - Bật toàn màn hình (Fullscreen)
   - Cảnh báo khi chuyển tab / rời cửa sổ (đếm số lần + modal cảnh báo)
   - Chặn sao chép, bôi đen, chuột phải và phím tắt mở Inspect / DevTools
   - Cho phép học sinh bấm "Dừng làm trắc nghiệm" hoặc chuyển sang tab/bài học khác bất cứ lúc nào
     để tắt chế độ giám sát và học tiếp bình thường. */
(function () {
  var active = false;
  var userStopped = false;
  var leaveCount = 0;
  var lastLeaveTs = 0;
  var suppressUntil = 0;
  var toastTimer = null;

  function injectStyles() {
    if (document.getElementById("ptb-qg-style")) return;
    var st = document.createElement("style");
    st.id = "ptb-qg-style";
    st.textContent = [
      "body.ptb-qg-active { padding-top: 44px; }",
      "body.ptb-qg-active header.ptb-bar { top: 44px; }",
      "body.ptb-qg-active #pane-quiz, body.ptb-qg-active #pane-quiz * { user-select: none !important; -webkit-user-select: none !important; }",
      "#ptb-qg-bar { position: fixed; top: 0; left: 0; right: 0; min-height: 44px; background: linear-gradient(90deg, #0f172a, #1e293b); color: #f8fafc; border-bottom: 2px solid #f59e0b; display: none; align-items: center; justify-content: space-between; gap: 10px; padding: 6px 16px; z-index: 99990; font-size: 13px; box-shadow: 0 4px 14px rgba(0,0,0,0.28); flex-wrap: wrap; }",
      "#ptb-qg-bar.show { display: flex; }",
      ".ptb-qg-left { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-weight: 700; }",
      ".ptb-qg-pill { background: rgba(245,158,11,0.18); color: #fcd34d; border: 1px solid rgba(245,158,11,0.45); padding: 2px 10px; border-radius: 999px; font-weight: 800; font-size: 12px; }",
      ".ptb-qg-pill.danger { background: rgba(239,68,68,0.25); color: #fecaca; border-color: #ef4444; }",
      ".ptb-qg-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }",
      ".ptb-qg-btn { border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.12); color: #fff; padding: 5px 12px; border-radius: 7px; font-size: 12.5px; font-weight: 700; cursor: pointer; }",
      ".ptb-qg-btn:hover { background: rgba(255,255,255,0.22); }",
      ".ptb-qg-btn.stop { background: #dc2626; border-color: #ef4444; }",
      ".ptb-qg-btn.stop:hover { background: #b91c1c; }",
      ".ptb-qg-btn.fs { background: #2563eb; border-color: #3b82f6; }",
      ".ptb-qg-btn.fs:hover { background: #1d4ed8; }",
      "#ptb-qg-modal { position: fixed; inset: 0; background: rgba(15,23,42,0.78); backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; padding: 20px; z-index: 99999; }",
      "#ptb-qg-modal.show { display: flex; }",
      ".ptb-qg-card { background: #fff; color: #0f172a; max-width: 460px; width: 100%; border-radius: 16px; padding: 24px; box-shadow: 0 24px 50px rgba(0,0,0,0.4); border-top: 6px solid #dc2626; text-align: center; }",
      ".ptb-qg-card h3 { margin: 0 0 8px; font-size: 20px; font-weight: 800; color: #b91c1c; }",
      ".ptb-qg-card p { margin: 0 0 18px; font-size: 14.5px; line-height: 1.6; color: #334155; }",
      ".ptb-qg-mbtns { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }",
      ".ptb-qg-mbtn { border: 0; border-radius: 10px; padding: 10px 16px; font-size: 14px; font-weight: 700; cursor: pointer; }",
      ".ptb-qg-mbtn.resume { background: #2563eb; color: #fff; }",
      ".ptb-qg-mbtn.quit { background: #e2e8f0; color: #334155; }",
      "#ptb-qg-toast { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: #0f172a; color: #fef08a; border: 1px solid #f59e0b; padding: 10px 18px; border-radius: 10px; font-size: 13.5px; font-weight: 700; z-index: 99998; box-shadow: 0 10px 24px rgba(0,0,0,0.35); display: none; }",
      "#ptb-qg-toast.show { display: block; }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function ensureUI() {
    if (document.getElementById("ptb-qg-bar")) return;
    injectStyles();

    var bar = document.createElement("div");
    bar.id = "ptb-qg-bar";
    bar.innerHTML =
      '<div class="ptb-qg-left">' +
        '<span>🛡️ Chế độ làm trắc nghiệm</span>' +
        '<span class="ptb-qg-pill" id="ptb-qg-bar-warn">Rời màn hình: 0 lần</span>' +
        '<span id="ptb-qg-fs-hint" style="font-size:12px; color:#94a3b8; display:none;">(Đã thoát toàn màn hình)</span>' +
      '</div>' +
      '<div class="ptb-qg-actions">' +
        '<button type="button" class="ptb-qg-btn fs" id="ptb-qg-fs-btn">⛶ Bật toàn màn hình</button>' +
        '<button type="button" class="ptb-qg-btn stop" id="ptb-qg-stop-btn">🚪 Dừng làm trắc nghiệm</button>' +
      '</div>';
    document.body.appendChild(bar);

    var modal = document.createElement("div");
    modal.id = "ptb-qg-modal";
    modal.innerHTML =
      '<div class="ptb-qg-card" role="dialog" aria-modal="true">' +
        '<h3>⚠️ Cảnh báo chuyển tab / rời màn hình</h3>' +
        '<p id="ptb-qg-modal-msg">Hệ thống ghi nhận em vừa rời khỏi màn hình làm trắc nghiệm.</p>' +
        '<div class="ptb-qg-mbtns">' +
          '<button type="button" class="ptb-qg-mbtn resume" id="ptb-qg-resume-btn">↩️ Tiếp tục làm bài (Toàn màn hình)</button>' +
          '<button type="button" class="ptb-qg-mbtn quit" id="ptb-qg-quit-btn">🚪 Dừng làm trắc nghiệm</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    var toast = document.createElement("div");
    toast.id = "ptb-qg-toast";
    document.body.appendChild(toast);

    document.getElementById("ptb-qg-fs-btn").addEventListener("click", requestFS);
    document.getElementById("ptb-qg-stop-btn").addEventListener("click", function () {
      stopQuizGuard(true);
    });
    document.getElementById("ptb-qg-resume-btn").addEventListener("click", function () {
      modal.classList.remove("show");
      requestFS();
    });
    document.getElementById("ptb-qg-quit-btn").addEventListener("click", function () {
      modal.classList.remove("show");
      stopQuizGuard(true);
    });
  }

  function showToast(msg) {
    ensureUI();
    var t = document.getElementById("ptb-qg-toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.remove("show");
    }, 2200);
  }

  function isFS() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function requestFS() {
    suppressUntil = Date.now() + 500;
    var el = document.documentElement;
    var fn = el.requestFullscreen || el.webkitRequestFullscreen;
    if (fn) {
      try {
        var p = fn.call(el);
        if (p && typeof p.catch === "function") p.catch(function () {});
      } catch (e) {}
    }
  }

  function exitFS() {
    if (!isFS()) return;
    var fn = document.exitFullscreen || document.webkitExitFullscreen;
    if (fn) {
      try {
        var p = fn.call(document);
        if (p && typeof p.catch === "function") p.catch(function () {});
      } catch (e) {}
    }
  }

  function syncCounters() {
    var barWarn = document.getElementById("ptb-qg-bar-warn");
    if (barWarn) {
      barWarn.textContent = "Rời màn hình: " + leaveCount + " lần";
      barWarn.classList.toggle("danger", leaveCount > 0);
    }
    var bannerWarn = document.getElementById("ptb-qg-banner-warn");
    if (bannerWarn) {
      bannerWarn.textContent = "⚠️ Rời tab: " + leaveCount + " lần";
      bannerWarn.style.background = leaveCount > 0 ? "rgba(239,68,68,0.28)" : "rgba(255,255,255,0.16)";
    }
    var startBtn = document.getElementById("ptb-qg-start-btn");
    if (startBtn) {
      startBtn.textContent = active ? "🟢 Đang bật toàn màn hình" : "🚀 Bắt đầu làm bài (Toàn màn hình)";
    }
    var fsHint = document.getElementById("ptb-qg-fs-hint");
    var fsBtn = document.getElementById("ptb-qg-fs-btn");
    if (fsHint && fsBtn) {
      var inFs = isFS();
      fsHint.style.display = active && !inFs ? "inline" : "none";
      fsBtn.style.display = active && !inFs ? "inline-block" : "none";
    }
  }

  function startQuizGuard() {
    ensureUI();
    userStopped = false;
    active = true;
    suppressUntil = Date.now() + 600;
    document.body.classList.add("ptb-qg-active");
    document.getElementById("ptb-qg-bar").classList.add("show");
    requestFS();
    syncCounters();
  }

  function stopQuizGuard(byUser) {
    active = false;
    if (byUser) userStopped = true;
    document.body.classList.remove("ptb-qg-active");
    var bar = document.getElementById("ptb-qg-bar");
    var modal = document.getElementById("ptb-qg-modal");
    if (bar) bar.classList.remove("show");
    if (modal) modal.classList.remove("show");
    exitFS();
    syncCounters();
  }

  function resetQuizGuardCount() {
    leaveCount = 0;
    userStopped = false;
    syncCounters();
  }

  function handleLeave(reason) {
    if (!active) return;
    var now = Date.now();
    if (now < suppressUntil || now - lastLeaveTs < 700) return;
    lastLeaveTs = now;
    leaveCount++;
    syncCounters();
    var msgEl = document.getElementById("ptb-qg-modal-msg");
    if (msgEl) {
      msgEl.innerHTML =
        "Hệ thống ghi nhận em vừa <strong>" + reason + "</strong> (lần thứ <strong>" + leaveCount + "</strong>).<br>" +
        "Nếu muốn xem phần Lý thuyết / Thực hành hoặc nghỉ làm trắc nghiệm, em hãy bấm <strong>Dừng làm trắc nghiệm</strong>.";
    }
    var modal = document.getElementById("ptb-qg-modal");
    if (modal) modal.classList.add("show");
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) handleLeave("chuyển sang tab/ứng dụng khác");
  });

  window.addEventListener("blur", function () {
    if (!document.hidden) handleLeave("rời khỏi cửa sổ làm bài");
  });

  document.addEventListener("fullscreenchange", syncCounters);
  document.addEventListener("webkitfullscreenchange", syncCounters);

  // Chặn chuột phải, copy, cắt, chọn chữ khi đang làm trắc nghiệm
  ["copy", "cut", "contextmenu", "selectstart", "dragstart"].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      if (!active) return;
      e.preventDefault();
      if (ev === "copy" || ev === "cut") {
        showToast("🚫 Không thể sao chép nội dung khi đang làm trắc nghiệm!");
      } else if (ev === "contextmenu") {
        showToast("🚫 Chuột phải tạm khóa trong chế độ làm trắc nghiệm!");
      }
    }, true);
  });

  // Chặn phím tắt mở Inspect / DevTools & Copy / Print / View Source
  document.addEventListener("keydown", function (e) {
    if (!active) return;
    var key = (e.key || "").toUpperCase();
    var mod = e.ctrlKey || e.metaKey;
    var isInspect =
      e.key === "F12" ||
      (mod && e.shiftKey && (key === "I" || key === "J" || key === "C" || key === "K")) ||
      (e.metaKey && e.altKey && (key === "I" || key === "J" || key === "C")) ||
      (mod && key === "U");
    var isCopyOrExport = mod && (key === "C" || key === "X" || key === "A" || key === "S" || key === "P");

    if (isInspect) {
      e.preventDefault();
      e.stopPropagation();
      showToast("🚫 Đã chặn mở Inspect / DevTools khi đang làm trắc nghiệm!");
    } else if (isCopyOrExport) {
      e.preventDefault();
      e.stopPropagation();
      showToast("🚫 Đã chặn phím tắt sao chép / in khi đang làm trắc nghiệm!");
    }
  }, true);

  document.addEventListener("DOMContentLoaded", function () {
    ensureUI();
    // Tự động tắt giám sát nếu học sinh chuyển sang tab khác hoặc rời sang bài khác
    document.addEventListener("click", function (e) {
      var tabBtn = e.target.closest && e.target.closest(".tab-btn[data-tab]");
      if (tabBtn) {
        var tab = tabBtn.getAttribute("data-tab");
        if (tab !== "quiz") {
          if (active) stopQuizGuard(false);
          userStopped = false;
        }
        return;
      }

      var navLink = e.target.closest && e.target.closest(".ptb-home, .ptb-menu a, .ptb-step, .pager-btn, .footer-links a");
      if (navLink && active) {
        stopQuizGuard(false);
        return;
      }

      var opt = e.target.closest && e.target.closest("#pane-quiz .quiz-option");
      if (opt && !active && !userStopped) {
        startQuizGuard();
      }
    });
  });

  window.startQuizGuard = startQuizGuard;
  window.stopQuizGuard = function () { stopQuizGuard(true); };
  window.resetQuizGuardCount = resetQuizGuardCount;
  window.isQuizGuardActive = function () { return active; };
})();
