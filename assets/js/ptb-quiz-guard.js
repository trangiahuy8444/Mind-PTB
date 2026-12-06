/* Chế độ giám sát khi học sinh làm trắc nghiệm (Tab 3):
   - Mặc định ẩn toàn bộ câu hỏi cho tới khi học sinh bấm "Bắt đầu làm bài (Toàn màn hình)"
     (trừ khi mở với ?gv=1 để giáo viên chiếu TV Mode chữa bài).
   - Trong lúc làm bài: bật Toàn màn hình, chặn sao chép / bôi đen / chuột phải / Inspect,
     cảnh báo & đếm số lần chuyển tab / mất focus.
   - Nếu thoát toàn màn hình khi chưa hoàn thành đủ câu hỏi: hủy toàn bộ bài làm,
     đặt lại điểm 0/0, khóa ẩn đề để làm lại từ đầu.
   - Cho phép bấm "Dừng làm trắc nghiệm" hoặc chuyển sang tab / bài khác bất cứ lúc nào
     để thoát giám sát và học các nội dung khác bình thường. */
(function () {
  var isTeacherMode = /[?&]gv=1\b/.test(window.location.search || "");
  var active = false;
  var pendingStart = false;
  var fsEntered = false;
  var leaveCount = 0;
  var lastLeaveTs = 0;
  var suppressUntil = 0;
  var toastTimer = null;

  function injectStyles() {
    if (document.getElementById("ptb-qg-style")) return;
    var st = document.createElement("style");
    st.id = "ptb-qg-style";
    st.textContent = [
      "body.ptb-qg-locked #pane-quiz .quiz-card { display: none !important; }",
      "body.ptb-qg-locked #pane-quiz .ptb-qg-slide-locked { display: none !important; }",
      "body:not(.ptb-qg-locked) #ptb-qg-gate { display: none !important; }",
      "body.ptb-qg-active { padding-top: 44px; }",
      "body.ptb-qg-active header.ptb-bar { top: 44px; }",
      "body.ptb-qg-active #pane-quiz, body.ptb-qg-active #pane-quiz * { user-select: none !important; -webkit-user-select: none !important; }",
      "#ptb-qg-gate { background: #ffffff; border: 2px dashed #2563eb; border-radius: 16px; padding: 26px 22px; text-align: center; margin: 18px 0; box-shadow: 0 8px 24px rgba(15,23,42,0.06); }",
      "#ptb-qg-gate h4 { margin: 0 0 8px; font-size: 18px; font-weight: 800; color: #1e3a8a; }",
      "#ptb-qg-gate p { margin: 0 auto 14px; max-width: 600px; font-size: 14px; line-height: 1.6; color: #334155; }",
      "#ptb-qg-cancel-alert { display: none; max-width: 620px; margin: 0 auto 16px; background: #fef2f2; border: 1px solid #fecaca; border-left: 4px solid #dc2626; color: #991b1b; padding: 11px 14px; border-radius: 8px; font-size: 13.5px; font-weight: 700; text-align: left; }",
      "#ptb-qg-cancel-alert.show { display: block; }",
      ".ptb-qg-gate-btn { background: #10b981; color: #fff; border: 0; border-radius: 10px; padding: 11px 22px; font-size: 15px; font-weight: 800; cursor: pointer; box-shadow: 0 4px 14px rgba(16,185,129,0.3); }",
      ".ptb-qg-gate-btn:hover { background: #059669; }",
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
    injectStyles();

    var quizPane = document.getElementById("pane-quiz");
    if (quizPane && !document.getElementById("ptb-qg-gate")) {
      // Đánh dấu các slide chỉ chứa câu hỏi để ẩn gọn trong TV Mode khi đang khóa đề
      quizPane.querySelectorAll(".ptb-slide").forEach(function (sl) {
        if (sl.querySelector(".quiz-card") && !sl.querySelector(".quiz-score-banner")) {
          sl.classList.add("ptb-qg-slide-locked");
        }
      });

      var banner = quizPane.querySelector(".quiz-score-banner");
      if (banner) {
        var gate = document.createElement("div");
        gate.id = "ptb-qg-gate";
        gate.innerHTML =
          '<div id="ptb-qg-cancel-alert"></div>' +
          '<h4>🔒 Chế Độ Làm Trắc Nghiệm Toàn Màn Hình</h4>' +
          '<p>Nhấn nút bên dưới để mở toàn bộ <strong>' + quizPane.querySelectorAll(".quiz-card").length + ' câu hỏi</strong>. ' +
          'Lưu ý: nếu em <strong>thoát toàn màn hình</strong> hoặc <strong>dừng giữa chừng</strong> khi chưa trả lời hết câu hỏi, bài làm sẽ bị <strong>hủy để làm lại từ đầu</strong>.</p>' +
          '<button type="button" class="ptb-qg-gate-btn" id="ptb-qg-gate-start">🚀 Bắt đầu làm bài (Toàn màn hình)</button>' +
          '<p style="margin-top:12px; font-size:12.5px; color:#64748b;">Nếu chưa muốn làm trắc nghiệm, em có thể bấm các tab <strong>Lý thuyết / Mô phỏng / Thực hành</strong> phía trên để học bình thường.</p>';
        banner.parentNode.insertBefore(gate, banner.nextSibling);
        document.getElementById("ptb-qg-gate-start").addEventListener("click", startQuizGuard);
      }
    }

    if (!document.getElementById("ptb-qg-bar")) {
      var bar = document.createElement("div");
      bar.id = "ptb-qg-bar";
      bar.innerHTML =
        '<div class="ptb-qg-left">' +
          '<span>🛡️ Đang làm trắc nghiệm (Toàn màn hình)</span>' +
          '<span class="ptb-qg-pill" id="ptb-qg-bar-warn">Rời tab: 0 lần</span>' +
        '</div>' +
        '<div class="ptb-qg-actions">' +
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
            '<button type="button" class="ptb-qg-mbtn resume" id="ptb-qg-resume-btn">↩️ Quay lại làm bài</button>' +
            '<button type="button" class="ptb-qg-mbtn quit" id="ptb-qg-quit-btn">🚪 Dừng (Hủy bài làm)</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      var toast = document.createElement("div");
      toast.id = "ptb-qg-toast";
      document.body.appendChild(toast);

      document.getElementById("ptb-qg-stop-btn").addEventListener("click", function () {
        stopQuizGuard(true);
      });
      document.getElementById("ptb-qg-resume-btn").addEventListener("click", function () {
        modal.classList.remove("show");
        if (!isFS()) requestFS();
      });
      document.getElementById("ptb-qg-quit-btn").addEventListener("click", function () {
        modal.classList.remove("show");
        stopQuizGuard(true);
      });
    }
  }

  function showToast(msg) {
    ensureUI();
    var t = document.getElementById("ptb-qg-toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.remove("show");
    }, 2400);
  }

  function isFS() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function requestFS() {
    suppressUntil = Date.now() + 600;
    var el = document.documentElement;
    var fn = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!fn) return null;
    try {
      return fn.call(el);
    } catch (e) {
      return null;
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

  function getQuizProgress() {
    var total = document.querySelectorAll("#pane-quiz .quiz-card").length;
    var answered = document.querySelectorAll('#pane-quiz .quiz-card[data-answered="true"]').length;
    return { total: total, answered: answered, complete: total > 0 && answered >= total };
  }

  function resetQuizState() {
    document.querySelectorAll("#pane-quiz .quiz-card").forEach(function (card) {
      delete card.dataset.answered;
      card.classList.remove("answered-correct", "answered-wrong");
      card.querySelectorAll(".quiz-option").forEach(function (opt) {
        opt.classList.remove("correct", "wrong");
        var radio = opt.querySelector('input[type="radio"]');
        if (radio) {
          radio.checked = false;
          radio.disabled = false;
        }
      });
      var fb = card.querySelector(".quiz-feedback");
      if (fb) {
        fb.classList.remove("show", "success", "error");
        fb.innerHTML = "";
      }
    });
    if (typeof quizStats !== "undefined") {
      Object.keys(quizStats).forEach(function (k) {
        if (k !== "total" && k !== "answered" && k !== "correct") delete quizStats[k];
      });
      quizStats.total = 0;
      quizStats.answered = 0;
      quizStats.correct = 0;
    }
    var scoreEl = document.getElementById("quiz-score-display");
    if (scoreEl) scoreEl.innerText = "0 / 0";
    if (typeof window.updateL8QuizProgress === "function") window.updateL8QuizProgress();
    if (typeof window.updateL7QuizProgress === "function") window.updateL7QuizProgress();
  }

  function setCancelAlert(msg) {
    var box = document.getElementById("ptb-qg-cancel-alert");
    if (!box) return;
    if (msg) {
      box.textContent = msg;
      box.classList.add("show");
    } else {
      box.textContent = "";
      box.classList.remove("show");
    }
  }

  function syncCounters() {
    var barWarn = document.getElementById("ptb-qg-bar-warn");
    if (barWarn) {
      barWarn.textContent = "Rời tab: " + leaveCount + " lần";
      barWarn.classList.toggle("danger", leaveCount > 0);
    }
    var bannerWarn = document.getElementById("ptb-qg-banner-warn");
    if (bannerWarn) {
      bannerWarn.textContent = "⚠️ Rời tab: " + leaveCount + " lần";
      bannerWarn.style.background = leaveCount > 0 ? "rgba(239,68,68,0.28)" : "rgba(255,255,255,0.16)";
    }
    var startBtn = document.getElementById("ptb-qg-start-btn");
    if (startBtn) {
      startBtn.textContent = active ? "🟢 Đang làm bài (Toàn màn hình)" : "🚀 Bắt đầu làm bài (Toàn màn hình)";
    }
  }

  function finalizeStart() {
    if (!pendingStart && !isFS()) return;
    pendingStart = false;
    active = true;
    fsEntered = true;
    suppressUntil = Date.now() + 600;
    setCancelAlert("");
    document.body.classList.remove("ptb-qg-locked");
    document.body.classList.add("ptb-qg-active");
    var bar = document.getElementById("ptb-qg-bar");
    if (bar) bar.classList.add("show");
    syncCounters();
  }

  function startQuizGuard() {
    ensureUI();
    setCancelAlert("");
    pendingStart = true;
    var p = requestFS();
    if (p && typeof p.then === "function") {
      p.then(function () {
        finalizeStart();
      }).catch(function () {
        pendingStart = false;
        active = false;
        fsEntered = false;
        if (!isTeacherMode) document.body.classList.add("ptb-qg-locked");
        setCancelAlert("⚠️ Trình duyệt chưa bật được chế độ Toàn màn hình. Em hãy cho phép Toàn màn hình để mở đề trắc nghiệm.");
        syncCounters();
      });
    } else if (isFS()) {
      finalizeStart();
    }
  }

  function cancelAndLock(reasonMsg) {
    active = false;
    pendingStart = false;
    fsEntered = false;
    document.body.classList.remove("ptb-qg-active");
    if (!isTeacherMode) document.body.classList.add("ptb-qg-locked");
    var bar = document.getElementById("ptb-qg-bar");
    var modal = document.getElementById("ptb-qg-modal");
    if (bar) bar.classList.remove("show");
    if (modal) modal.classList.remove("show");
    resetQuizState();
    setCancelAlert(reasonMsg);
    syncCounters();
  }

  function stopQuizGuard(byUser) {
    var prog = getQuizProgress();
    var wasActive = active;
    active = false;
    pendingStart = false;
    fsEntered = false;
    document.body.classList.remove("ptb-qg-active");
    var bar = document.getElementById("ptb-qg-bar");
    var modal = document.getElementById("ptb-qg-modal");
    if (bar) bar.classList.remove("show");
    if (modal) modal.classList.remove("show");

    if (!prog.complete) {
      resetQuizState();
      if (!isTeacherMode) document.body.classList.add("ptb-qg-locked");
      if (wasActive && byUser) {
        setCancelAlert("ℹ️ Em đã dừng làm trắc nghiệm nên bài làm dở đã được hủy. Bấm Bắt đầu để làm lại từ đầu bất cứ lúc nào.");
      }
    }
    exitFS();
    syncCounters();
  }

  function resetQuizGuardCount() {
    leaveCount = 0;
    syncCounters();
  }

  function onFullscreenChange() {
    if (isFS()) {
      if (pendingStart) finalizeStart();
      syncCounters();
      return;
    }
    // Học sinh thoát toàn màn hình giữa chừng
    if (active && fsEntered) {
      var prog = getQuizProgress();
      if (prog.complete) {
        active = false;
        fsEntered = false;
        document.body.classList.remove("ptb-qg-active");
        var bar = document.getElementById("ptb-qg-bar");
        var modal = document.getElementById("ptb-qg-modal");
        if (bar) bar.classList.remove("show");
        if (modal) modal.classList.remove("show");
        syncCounters();
        showToast("✅ Em đã hoàn thành đủ " + prog.total + " câu! Điểm của em được giữ nguyên.");
      } else {
        cancelAndLock("❌ Bài làm đã bị hủy vì em đã thoát toàn màn hình khi chưa hoàn thành hết " + prog.total + " câu! Bấm Bắt đầu để làm lại từ đầu.");
        showToast("❌ Đã thoát toàn màn hình — bài làm bị hủy, làm lại từ đầu!");
      }
    }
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
        "Nếu muốn xem phần Lý thuyết / Thực hành hoặc nghỉ làm bài, em hãy bấm <strong>Dừng (Hủy bài làm)</strong>.";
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

  document.addEventListener("fullscreenchange", onFullscreenChange);
  document.addEventListener("webkitfullscreenchange", onFullscreenChange);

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

  // Khóa ngay từ đầu (trừ khi giáo viên mở ?gv=1)
  if (!isTeacherMode && document.body) {
    document.body.classList.add("ptb-qg-locked");
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!isTeacherMode) document.body.classList.add("ptb-qg-locked");
    ensureUI();
    syncCounters();

    // Cho phép học sinh chuyển sang tab khác / bài khác bất cứ lúc nào nếu không làm trắc nghiệm nữa
    document.addEventListener("click", function (e) {
      var tabBtn = e.target.closest && e.target.closest(".tab-btn[data-tab]");
      if (tabBtn) {
        var tab = tabBtn.getAttribute("data-tab");
        if (tab !== "quiz" && (active || pendingStart)) {
          stopQuizGuard(false);
        }
        return;
      }

      var navLink = e.target.closest && e.target.closest(".ptb-home, .ptb-menu a, .ptb-step, .pager-btn, .footer-links a");
      if (navLink && (active || pendingStart)) {
        stopQuizGuard(false);
      }
    });
  });

  window.startQuizGuard = startQuizGuard;
  window.stopQuizGuard = function () { stopQuizGuard(true); };
  window.resetQuizGuardCount = resetQuizGuardCount;
  window.isQuizGuardActive = function () { return active; };
})();
