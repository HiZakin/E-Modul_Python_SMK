// ============================================================================
// app.js — Logika Interaktif E-Modul Dasar Pemrograman Python (PjBL SMK)
// ============================================================================

(function () {
  "use strict";

  const ACCOUNTS_KEY = "emodul_python_smk_accounts_v2";
  const SESSION_KEY = "emodul_python_smk_session_v2";
  const DATA = window.EMODUL_DATA;
  const ENGINE = window.PythonTestEngine;

  // State aplikasi per akun (disimpan otomatis di localStorage)
  let accounts = loadAccounts();
  let currentUsername = loadSession();
  let state = getActiveAccountState();
  let activeBabIdx = 0;
  let activeSubIdx = 0;

  function emptyProgress() {
    return {
      completedLabs: {},
      labDrafts: {},
      proyekDraft: "",
      proyekPassed: 0,
      refleksi: {
        konsep: "",
        kendala: "",
        pengalaman: ""
      }
    };
  }

  function defaultState() {
    return Object.assign({ user: null }, emptyProgress());
  }

  function loadAccounts() {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function loadSession() {
    try {
      return localStorage.getItem(SESSION_KEY) || null;
    } catch (e) {
      return null;
    }
  }

  function getActiveAccountState() {
    if (currentUsername && accounts[currentUsername]) {
      return Object.assign(defaultState(), accounts[currentUsername]);
    }
    return defaultState();
  }

  function saveState() {
    try {
      if (currentUsername) {
        accounts[currentUsername] = state;
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
        localStorage.setItem(SESSION_KEY, currentUsername);
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch (e) {
      // Abaikan jika storage penuh/mode privat
    }
  }

  // ---------- HELPER DOM & TAB INDENT ----------
  const $ = (id) => document.getElementById(id);

  function enableTabIndent(textarea) {
    if (!textarea) return;
    textarea.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = this.selectionStart;
        const end = this.selectionEnd;
        this.value = this.value.substring(0, start) + "    " + this.value.substring(end);
        this.selectionStart = this.selectionEnd = start + 4;
      }
    });
  }

  function renderErrorBox(el, feedback) {
    if (!feedback) {
      el.classList.add("hidden");
      el.innerHTML = "";
      return;
    }
    el.classList.remove("hidden");
    el.innerHTML =
      `<h5>Penerjemah Error Indonesia: ${escapeHtml(feedback.title)}</h5>` +
      `<p>${escapeHtml(feedback.detail)}</p>` +
      `<p style="margin-top:4px;"><strong>Solusi:</strong> ${escapeHtml(feedback.solusi)}</p>`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // ---------- NAVIGASI & DRAWER ----------
  function closeDrawer() {
    $("sidebar").classList.remove("open");
    $("sidebar-overlay").classList.remove("open");
  }

  function switchView(viewName) {
    document.querySelectorAll(".view-section").forEach((s) => s.classList.add("hidden"));
    const target = $("view-" + viewName);
    if (target) target.classList.remove("hidden");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });
    closeDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (viewName === "beranda") renderBeranda();
    if (viewName === "materi") renderMateriView();
    if (viewName === "proyek") renderProyekView();
    if (viewName === "refleksi") renderRefleksiView();
    if (viewName === "profil") renderProfilView();
  }

  function updateProgressUI() {
    const totalLabs = DATA.babList.reduce((acc, b) => acc + b.subMateri.length, 0);
    const doneCount = Object.keys(state.completedLabs).filter((k) => state.completedLabs[k]).length;
    const pct = totalLabs > 0 ? Math.round((doneCount / totalLabs) * 100) : 0;

    $("topbar-progress").textContent = `${doneCount}/${totalLabs} Lab`;
    $("sidebar-progress-fill").style.width = pct + "%";
    $("sidebar-progress-text").textContent = `${doneCount} dari ${totalLabs} Lab Mini selesai (${pct}%)`;

    if (state.user) {
      $("topbar-user").textContent = `${state.user.nama} (${state.user.kelas})`;
    }
  }

  // ---------- LAYAR 1: AKSES AWAL & PROFIL ----------
  function setAuthMode(mode) {
    const isLogin = mode === "login";
    $("tab-login").classList.toggle("active", isLogin);
    $("tab-register").classList.toggle("active", !isLogin);
    $("login-form").classList.toggle("hidden", !isLogin);
    $("register-form").classList.toggle("hidden", isLogin);
    $("auth-error").classList.add("hidden");
    $("auth-error").textContent = "";
  }

  function showAuthError(msg) {
    $("auth-error").textContent = msg;
    $("auth-error").classList.remove("hidden");
  }

  function showAppOrAuth() {
    if (currentUsername && state.user && state.user.nama) {
      $("auth-screen").classList.add("hidden");
      $("app-shell").classList.remove("hidden");
      updateProgressUI();
      switchView("beranda");
    } else {
      $("auth-screen").classList.remove("hidden");
      $("app-shell").classList.add("hidden");
      const hasAnyAccount = Object.keys(accounts).length > 0;
      setAuthMode(hasAnyAccount ? "login" : "register");
    }
  }

  // ---------- LAYAR 2: BERANDA & PETA 6 BAB ----------
  function renderBeranda() {
    const grid = $("bab-grid");
    grid.innerHTML = "";
    DATA.babList.forEach((bab, bIdx) => {
      const totalSub = bab.subMateri.length;
      const doneSub = bab.subMateri.filter((s) => s.labMini && state.completedLabs[s.labMini.id]).length;
      const card = document.createElement("div");
      card.className = "bab-card" + (doneSub === totalSub ? " completed" : "");
      card.innerHTML =
        `<div>` +
        `<div class="bab-tag">${escapeHtml(bab.kode)} • ${totalSub} Sub-Materi</div>` +
        `<h3>${escapeHtml(bab.judul)}</h3>` +
        `<p>${escapeHtml(bab.subjudul)}</p>` +
        `</div>` +
        `<div class="bab-meta">` +
        `<span>${doneSub}/${totalSub} Lab Sandbox</span>` +
        `<span style="color:var(--blue);">${doneSub === totalSub ? "Selesai ✓" : "Buka Bab →"}</span>` +
        `</div>`;
      card.addEventListener("click", () => {
        activeBabIdx = bIdx;
        activeSubIdx = 0;
        switchView("materi");
      });
      grid.appendChild(card);
    });
  }

  // ---------- LAYAR 3: SUB-MATERI & INLINE SANDBOX ----------
  function renderMateriView() {
    const bab = DATA.babList[activeBabIdx];
    const sub = bab.subMateri[activeSubIdx];
    const lab = sub.labMini;

    $("materi-bab-heading").textContent = `${bab.kode}: ${bab.judul}`;
    $("materi-bab-subjudul").textContent = `${bab.subjudul} • Estimasi: ${bab.durasi}`;

    // Switcher Bab 1-6
    const sw = $("bab-switcher");
    sw.innerHTML = "";
    DATA.babList.forEach((b, idx) => {
      const btn = document.createElement("button");
      btn.className = "pill-tab" + (idx === activeBabIdx ? " active" : "");
      btn.textContent = b.kode;
      btn.addEventListener("click", () => {
        activeBabIdx = idx;
        activeSubIdx = 0;
        renderMateriView();
      });
      sw.appendChild(btn);
    });

    // Tabs 5 Sub-Materi
    const st = $("sub-tabs");
    st.innerHTML = "";
    bab.subMateri.forEach((s, idx) => {
      const isDone = s.labMini && state.completedLabs[s.labMini.id];
      const btn = document.createElement("button");
      btn.className = "sub-tab" + (idx === activeSubIdx ? " active" : "") + (isDone ? " done" : "");
      btn.textContent = `Sub ${s.kodeSub}`;
      btn.addEventListener("click", () => {
        activeSubIdx = idx;
        renderMateriView();
      });
      st.appendChild(btn);
    });

    // Sintaks PjBL Tahap 1-3
    $("pjbl-bab-banner").innerHTML =
      `<strong>SINTAKS PjBL TAHAP 1–3 (ORIENTASI &amp; RENCANA 4 JP):</strong><br>` +
      `${escapeHtml(bab.pjblTahap1)}<br>` +
      `<span style="color:#78350f;font-size:0.85rem;">${escapeHtml(bab.pjblTahap3)}</span>`;

    // Konten Sub-Materi + bungkus tabel agar bisa di-scroll horizontal di HP
    $("sub-judul").textContent = `Sub-Materi ${sub.kodeSub} — ${sub.judulSub}`;
    $("sub-sumber").textContent = sub.sumberBadge || "Materi Python SMK";
    const materiEl = $("materi-body");
    materiEl.innerHTML = sub.kontenHTML || "";
    materiEl.querySelectorAll("table").forEach((tbl) => {
      const wrap = document.createElement("div");
      wrap.className = "table-scroll";
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });

    // Inline Lab Sandbox
    const labId = lab.id;
    const isLabDone = Boolean(state.completedLabs[labId]);
    $("lab-title").textContent = `${lab.kodeLab} — ${lab.judul} (${lab.estimasi || "3 Menit"})`;
    const badge = $("lab-status-badge");
    badge.textContent = isLabDone ? "Status: Selesai (100/100)" : "Belum Selesai";
    badge.className = "status-badge" + (isLabDone ? " done" : "");

    $("lab-scenario").innerHTML = `<strong>Tugas Praktik:</strong> ${lab.skenario || ""}`;
    const savedDraft = state.labDrafts[labId];
    $("lab-editor").value = savedDraft !== undefined ? savedDraft : (lab.starterCode || "");
    $("lab-stdin").value = lab.defaultStdin || "";
    $("lab-output").textContent = 'Tekan "Jalankan Sandbox" atau "Periksa Lab" untuk melihat hasil...';
    renderErrorBox($("lab-error-box"), null);
    $("lab-pass-box").classList.add("hidden");
    $("lab-hint-box").classList.add("hidden");
    $("lab-hint-box").textContent = `Petunjuk: ${lab.petunjuk || "Periksa kembali contoh kode pada materi di atas."}`;

    // Rangkuman & Contoh Kode Lengkap Bab
    $("bab-rangkuman").textContent = bab.rangkuman || "";
    $("bab-contoh-kode").textContent = bab.contohKode || "";

    // Prev / Next buttons
    $("btn-sub-prev").disabled = activeBabIdx === 0 && activeSubIdx === 0;
    const isLast = activeBabIdx === DATA.babList.length - 1 && activeSubIdx === bab.subMateri.length - 1;
    $("btn-sub-next").textContent = isLast ? "Lanjut ke Mini-Project Kasir →" : "Sub-Materi Berikutnya →";
  }

  // ---------- LAYAR 4: LIVE PYTHON RUNNER ----------
  const RUNNER_PRESETS = {
    kasir: {
      code: "# Eksperimen Hitung Diskon Kasir\nnama = input()\nharga = int(input())\nif harga >= 100000:\n    print('Diskon Aktif untuk', nama)\nelse:\n    print('Harga normal:', harga)",
      stdin: "Mouse Gaming\n120000"
    },
    error: {
      code: "# Contoh sengaja lupa titik dua (:) untuk uji Penerjemah Error\nnilai = 80\nif nilai >= 75\n    print('Lulus')",
      stdin: ""
    },
    loop: {
      code: "# Contoh Perulangan for di Python\nfor i in range(1, 6):\n    print('Latihan Python ke-', i)",
      stdin: ""
    }
  };

  // ---------- LAYAR 5: MINI-PROJECT KASIR PjBL ----------
  function renderProyekView() {
    const p = DATA.proyekPjBL;
    $("proyek-skenario").innerHTML = `<strong>Skenario Proyek Kasir Toko:</strong> ${escapeHtml(p.skenario)}`;
    if (!$("proyek-editor").value.trim()) {
      $("proyek-editor").value = state.proyekDraft || p.templateKodeProyek || "";
    }
  }

  // ---------- LAYAR 6: REFLEKSI & GLOSARIUM ----------
  function renderRefleksiView() {
    $("ref-konsep").value = state.refleksi.konsep || "";
    $("ref-kendala").value = state.refleksi.kendala || "";
    $("ref-pengalaman").value = state.refleksi.pengalaman || "";
    $("gform-link").href = (DATA.meta && DATA.meta.googleFormUrl) || "#";
    renderGlosarium($("glosarium-search").value || "");
  }

  function renderGlosarium(keyword) {
    const kw = keyword.trim().toLowerCase();
    const items = DATA.glosarium.filter((g) => {
      if (!kw) return true;
      return (
        g.istilah.toLowerCase().includes(kw) ||
        g.kategori.toLowerCase().includes(kw) ||
        g.definisi.toLowerCase().includes(kw)
      );
    });
    $("glosarium-count").textContent = items.length;
    const list = $("glosarium-list");
    list.innerHTML = "";
    items.forEach((g) => {
      const div = document.createElement("div");
      div.className = "glosarium-item";
      div.innerHTML =
        `<div><strong>${escapeHtml(g.istilah)}</strong><span class="glosarium-cat">${escapeHtml(g.kategori)}</span></div>` +
        `<p>${escapeHtml(g.definisi)}</p>`;
      list.appendChild(div);
    });
  }

  // ---------- MENU 6: PROFIL ----------
  function renderProfilView() {
    const u = state.user || {};
    const totalLabs = DATA.babList.reduce((acc, b) => acc + b.subMateri.length, 0);
    const doneLabs = Object.keys(state.completedLabs).filter((k) => state.completedLabs[k]).length;
    $("profil-details").innerHTML =
      `<p><strong>Nama Lengkap:</strong> ${escapeHtml(u.nama)}</p>` +
      `<p><strong>No. Absen / Kelas:</strong> ${escapeHtml(u.absen)} / ${escapeHtml(u.kelas)}</p>` +
      `<p><strong>Username:</strong> ${escapeHtml(u.username)}</p>` +
      `<p><strong>Progres Inline Sandbox:</strong> ${doneLabs} / ${totalLabs} Lab Selesai</p>` +
      `<p><strong>Capaian Proyek Kasir:</strong> ${state.proyekPassed || 0} / 4 Logika Terpenuhi</p>`;
  }

  // ---------- EVENT LISTENERS ----------
  function bindEvents() {
    enableTabIndent($("lab-editor"));
    enableTabIndent($("runner-editor"));
    enableTabIndent($("proyek-editor"));

    // Layar 1 Auth (Tab Masuk & Daftar Akun Baru)
    $("tab-login").addEventListener("click", () => setAuthMode("login"));
    $("tab-register").addEventListener("click", () => setAuthMode("register"));

    $("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const uname = $("login-username").value.trim().toLowerCase();
      const pwd = $("login-password").value;
      const acc = accounts[uname];
      if (!acc) {
        showAuthError("Username belum terdaftar. Silakan buat akun melalui tab Daftar Akun Baru.");
        return;
      }
      if (acc.password !== pwd) {
        showAuthError("Kata sandi tidak sesuai. Silakan periksa kembali.");
        return;
      }
      currentUsername = uname;
      state = getActiveAccountState();
      saveState();
      $("login-form").reset();
      showAppOrAuth();
    });

    $("register-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = $("inp-nama").value.trim();
      const absen = $("inp-absen").value.trim();
      const kelas = $("inp-kelas").value.trim();
      const unameRaw = $("inp-username").value.trim();
      const uname = unameRaw.toLowerCase();
      const pwd = $("inp-password").value;

      if (!uname) {
        showAuthError("Username tidak boleh kosong.");
        return;
      }
      if (accounts[uname]) {
        showAuthError("Username sudah terdaftar. Silakan masuk melalui tab Masuk.");
        return;
      }
      currentUsername = uname;
      state = Object.assign(defaultState(), {
        user: { nama, absen, kelas, username: unameRaw },
        password: pwd
      });
      saveState();
      $("register-form").reset();
      showAppOrAuth();
    });

    // Drawer mobile
    $("btn-menu-toggle").addEventListener("click", () => {
      $("sidebar").classList.toggle("open");
      $("sidebar-overlay").classList.toggle("open");
    });
    $("sidebar-overlay").addEventListener("click", closeDrawer);

    // Nav buttons
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.getAttribute("data-view")));
    });
    $("topbar-user").addEventListener("click", () => switchView("profil"));
    $("btn-go-proyek").addEventListener("click", () => switchView("proyek"));

    // Layar 3: Inline Sandbox
    $("lab-editor").addEventListener("input", () => {
      const lab = DATA.babList[activeBabIdx].subMateri[activeSubIdx].labMini;
      state.labDrafts[lab.id] = $("lab-editor").value;
      saveState();
    });

    $("btn-lab-run").addEventListener("click", async () => {
      const code = $("lab-editor").value;
      const stdin = $("lab-stdin").value;
      $("lab-output").textContent = "Menjalankan kode Python...";
      $("lab-pass-box").classList.add("hidden");
      const res = await ENGINE.runPythonCode(code, stdin);
      $("lab-output").textContent = res.success
        ? (res.output || "(Program selesai tanpa mencetak teks)")
        : (res.output ? res.output + "\n\n" : "") + res.rawError;
      renderErrorBox($("lab-error-box"), res.errorFeedback);
    });

    $("btn-lab-check").addEventListener("click", async () => {
      const lab = DATA.babList[activeBabIdx].subMateri[activeSubIdx].labMini;
      const code = $("lab-editor").value;
      $("lab-output").textContent = "Memeriksa hasil lab...";
      const evalRes = await ENGINE.runUnitTests(code, lab.testCases);
      const last = evalRes.lastRun;
      $("lab-output").textContent = last && last.success
        ? (last.output || "(Selesai)")
        : (last && last.rawError) || "Terjadi kesalahan eksekusi.";
      renderErrorBox($("lab-error-box"), last ? last.errorFeedback : null);

      const passBox = $("lab-pass-box");
      if (evalRes.passed) {
        state.completedLabs[lab.id] = true;
        saveState();
        updateProgressUI();
        $("lab-status-badge").textContent = "Status: Selesai (100/100)";
        $("lab-status-badge").className = "status-badge done";
        passBox.classList.remove("hidden");
        passBox.innerHTML = `<strong>✓ Lab Selesai (${evalRes.passedCount}/${evalRes.totalCount} Uji Lulus)!</strong> Kode Anda sesuai target latihan.`;
        // Update centang di sub-tabs
        document.querySelectorAll(".sub-tab")[activeSubIdx]?.classList.add("done");
      } else {
        passBox.classList.add("hidden");
        if (!last || last.success) {
          renderErrorBox($("lab-error-box"), {
            title: `Belum Sesuai Target (${evalRes.passedCount}/${evalRes.totalCount} Uji Lulus)`,
            detail: "Kode berjalan tanpa error, tetapi keluarannya belum sesuai dengan yang diminta pada tugas praktik.",
            solusi: "Klik tombol 'Petunjuk' untuk melihat arahan penulisan kode yang diharapkan."
          });
        }
      }
    });

    $("btn-lab-hint").addEventListener("click", () => {
      $("lab-hint-box").classList.toggle("hidden");
    });

    $("btn-lab-reset").addEventListener("click", () => {
      const lab = DATA.babList[activeBabIdx].subMateri[activeSubIdx].labMini;
      $("lab-editor").value = lab.starterCode || "";
      state.labDrafts[lab.id] = lab.starterCode || "";
      saveState();
    });

    $("btn-sub-prev").addEventListener("click", () => {
      if (activeSubIdx > 0) {
        activeSubIdx--;
      } else if (activeBabIdx > 0) {
        activeBabIdx--;
        activeSubIdx = DATA.babList[activeBabIdx].subMateri.length - 1;
      }
      renderMateriView();
    });

    $("btn-sub-next").addEventListener("click", () => {
      const bab = DATA.babList[activeBabIdx];
      if (activeSubIdx < bab.subMateri.length - 1) {
        activeSubIdx++;
        renderMateriView();
      } else if (activeBabIdx < DATA.babList.length - 1) {
        activeBabIdx++;
        activeSubIdx = 0;
        renderMateriView();
      } else {
        switchView("proyek");
      }
    });

    // Layar 4: Live Runner
    $("runner-editor").value = RUNNER_PRESETS.kasir.code;
    $("runner-stdin").value = RUNNER_PRESETS.kasir.stdin;

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-preset");
        const p = RUNNER_PRESETS[key];
        if (p) {
          $("runner-editor").value = p.code;
          $("runner-stdin").value = p.stdin;
          renderErrorBox($("runner-error-box"), null);
        }
      });
    });

    $("btn-runner-run").addEventListener("click", async () => {
      $("runner-output").textContent = "Menjalankan kode...";
      const res = await ENGINE.runPythonCode($("runner-editor").value, $("runner-stdin").value);
      $("runner-output").textContent = res.success
        ? (res.output || "(Selesai tanpa output)")
        : (res.output ? res.output + "\n\n" : "") + res.rawError;
      renderErrorBox($("runner-error-box"), res.errorFeedback);
    });

    $("btn-runner-clear").addEventListener("click", () => {
      $("runner-editor").value = "";
      $("runner-stdin").value = "";
      $("runner-output").textContent = "Editor dibersihkan.";
      renderErrorBox($("runner-error-box"), null);
    });

    // Layar 5: Proyek Kasir PjBL
    $("proyek-editor").addEventListener("input", () => {
      state.proyekDraft = $("proyek-editor").value;
      saveState();
    });

    $("btn-proyek-run").addEventListener("click", async () => {
      $("proyek-output").textContent = "Menjalankan Program Kasir...";
      const res = await ENGINE.runPythonCode($("proyek-editor").value, $("proyek-stdin").value);
      $("proyek-output").textContent = res.success
        ? (res.output || "(Selesai tanpa output)")
        : (res.output ? res.output + "\n\n" : "") + res.rawError;
      renderErrorBox($("proyek-error-box"), res.errorFeedback);
    });

    $("btn-proyek-eval").addEventListener("click", async () => {
      $("proyek-output").textContent = "Menguji 4 Logika Program Kasir...";
      const res = await ENGINE.evaluateCashierProject($("proyek-editor").value, $("proyek-stdin").value);
      $("proyek-output").textContent = res.success
        ? (res.output || "(Selesai tanpa output)")
        : (res.output ? res.output + "\n\n" : "") + res.rawError;
      renderErrorBox($("proyek-error-box"), res.errorFeedback);

      state.proyekPassed = res.passedCount;
      saveState();

      const badge = $("proyek-score-badge");
      badge.textContent = `${res.passedCount}/${res.totalCount} Logika Terpenuhi`;
      badge.style.background = res.allPassed ? "var(--emerald)" : "var(--amber)";

      const ul = $("proyek-checks");
      ul.innerHTML = "";
      res.checks.forEach((c) => {
        const li = document.createElement("li");
        li.className = "check-item " + (c.passed ? "ok" : "fail");
        li.innerHTML = `<strong>${escapeHtml(c.label)} [${c.passed ? "OK" : "BELUM"}]</strong><br>${escapeHtml(c.detail)}`;
        ul.appendChild(li);
      });
    });

    $("btn-proyek-reset").addEventListener("click", () => {
      $("proyek-editor").value = DATA.proyekPjBL.templateKodeProyek || "";
      state.proyekDraft = $("proyek-editor").value;
      saveState();
    });

    // Layar 6: Refleksi & Glosarium
    $("refleksi-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.refleksi = {
        konsep: $("ref-konsep").value.trim(),
        kendala: $("ref-kendala").value.trim(),
        pengalaman: $("ref-pengalaman").value.trim()
      };
      saveState();
      $("ref-saved-msg").textContent = "✓ Catatan refleksi tersimpan di browser!";
      setTimeout(() => { $("ref-saved-msg").textContent = ""; }, 3000);
    });

    $("glosarium-search").addEventListener("input", (e) => {
      renderGlosarium(e.target.value);
    });

    // Profil & Reset
    $("btn-logout").addEventListener("click", () => {
      // Simpan progres akun terakhir lalu keluarkan sesi tanpa menghapus akun
      saveState();
      currentUsername = null;
      localStorage.removeItem(SESSION_KEY);
      state = defaultState();
      showAppOrAuth();
    });

    $("btn-reset-all").addEventListener("click", () => {
      if (confirm("Reset seluruh progres lab, draf kode, dan catatan refleksi pada akun ini?")) {
        if (currentUsername && accounts[currentUsername]) {
          const keptUser = state.user;
          const keptPwd = state.password;
          state = Object.assign(defaultState(), { user: keptUser, password: keptPwd });
          saveState();
          updateProgressUI();
          renderProfilView();
        }
      }
    });
  }

  // Init
  bindEvents();
  showAppOrAuth();
})();
