// ============================================================================
// python_engine.js
// Mesin Eksekusi Python Client-Side (Skulpt) + Indonesian Error Translator
// + Auto-Grader 30 Inline Sandbox & Evaluator 4 Logika Mini-Project Kasir PjBL
// ============================================================================

window.PythonTestEngine = (function () {
  "use strict";

  // 1. Indonesian Error Translator (Rule-Based Pattern Matching)
  function translatePythonError(errMsg, code) {
    const msg = String(errMsg || "");
    const lines = String(code || "").split("\n");

    let lineMatch = msg.match(/line\s+(\d+)/i);
    let lineNum = lineMatch ? parseInt(lineMatch[1], 10) : null;

    if (!lineNum) {
      for (let i = 0; i < lines.length; i++) {
        const trimmed = lines[i].trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        if (/^(if|elif|else|for|while|def)\b/.test(trimmed) && !trimmed.endsWith(":")) {
          lineNum = i + 1;
          break;
        }
      }
    }

    const lineInfo = lineNum ? `pada Baris ${lineNum}` : "pada kode program Anda";

    if (/SyntaxError|ParseError|bad input|expected ':'/i.test(msg)) {
      if (lineNum && lines[lineNum - 1]) {
        const l = lines[lineNum - 1].trim();
        if (/^(if|elif|else|for|while|def)\b/.test(l) && !l.endsWith(":")) {
          return {
            title: `Kesalahan Penulisan (SyntaxError) ${lineInfo}`,
            detail: `Anda lupa menambahkan tanda titik dua (:) di akhir pernyataan "${l}".`,
            solusi: `Tambahkan tanda titik dua (:) di akhir baris ke-${lineNum}, contoh: ${l}:`
          };
        }
      }
      return {
        title: `Kesalahan Penulisan (SyntaxError) ${lineInfo}`,
        detail: `Terdapat penulisan sintaks Python yang belum sesuai aturan (${msg}).`,
        solusi: `Periksa tanda titik dua (:) di akhir if/elif/else/for/while, pasangan tanda kurung ( ), dan tanda petik "..." ${lineInfo}.`
      };
    }

    if (/IndentationError|unindent|unexpected indent/i.test(msg)) {
      return {
        title: `Kesalahan Spasi Menjorok (IndentationError) ${lineInfo}`,
        detail: "Baris kode di dalam blok if, elif, else, for, atau while belum menjorok ke dalam secara sejajar.",
        solusi: `Berikan 4 spasi (atau 1 tombol Tab) secara konsisten pada baris di bawah if/else/for/while ${lineInfo}.`
      };
    }

    if (/NameError|is not defined/i.test(msg)) {
      const m = msg.match(/name\s+'([^']+)'\s+is not defined/i);
      const varName = m ? m[1] : "variabel/fungsi";
      return {
        title: `Nama Tidak Dikenali (NameError) ${lineInfo}`,
        detail: `Python tidak mengenali nama '${varName}'. Mungkin salah ketik huruf besar/kecil atau variabel belum dibuat.`,
        solusi: `Pastikan '${varName}' sudah diberi nilai sebelumnya dan perintah bawaan memakai huruf kecil (misal: print bukan Print).`
      };
    }

    if (/TypeError/i.test(msg)) {
      return {
        title: `Ketidakcocokan Tipe Data (TypeError) ${lineInfo}`,
        detail: "Anda mencoba mengoperasikan dua tipe data yang berbeda (misalnya teks string dihitung langsung dengan angka int).",
        solusi: "Gunakan fungsi konversi int() atau float() pada input() sebelum dihitung, atau str() saat menggabungkan angka dengan teks."
      };
    }

    if (/ValueError/i.test(msg)) {
      return {
        title: `Kesalahan Nilai Konversi (ValueError) ${lineInfo}`,
        detail: "Nilai yang dimasukkan tidak bisa diubah menjadi angka oleh fungsi int() atau float().",
        solusi: "Pastikan data pada kotak Masukan Simulasi (stdin) untuk harga/jumlah berupa angka tanpa huruf atau titik."
      };
    }

    if (/ZeroDivisionError/i.test(msg)) {
      return {
        title: `Pembagian dengan Nol (ZeroDivisionError) ${lineInfo}`,
        detail: "Program mencoba membagi sebuah bilangan dengan angka 0.",
        solusi: "Pastikan nilai pembagi tidak bernilai 0 sebelum melakukan operasi pembagian (/)."
      };
    }

    if (/EOFError|input/i.test(msg) && /EOF/i.test(msg)) {
      return {
        title: `Masukan Simulasi Kurang (EOFError) ${lineInfo}`,
        detail: "Kode Anda memanggil input() lebih banyak daripada jumlah baris data di kotak Masukan Simulasi (stdin).",
        solusi: "Tambahkan baris data pada kotak Masukan Simulasi (stdin), satu nilai per baris, sesuai jumlah perintah input()."
      };
    }

    if (/TimeLimitError/i.test(msg)) {
      return {
        title: "Waktu Eksekusi Habis (Kemungkinan Infinite Loop)",
        detail: "Perulangan while/for berjalan terus-menerus tanpa berhenti.",
        solusi: "Periksa kondisi berhenti pada perulangan while Anda dan pastikan nilai penghitung berubah di setiap iterasi."
      };
    }

    return {
      title: `Kesalahan Eksekusi Program ${lineInfo}`,
      detail: msg || "Terjadi kesalahan saat menjalankan kode Python.",
      solusi: "Periksa kembali penulisan sintaks, nama variabel, dan masukan simulasi (stdin) pada baris terkait."
    };
  }

  // 2. Eksekusi Kode Python via Skulpt
  async function runPythonCode(code, customInputString) {
    const start = performance.now();
    const rawCode = String(code || "");
    const inputLines = String(customInputString || "")
      .replace(/\r\n/g, "\n")
      .split("\n");
    let inputIdx = 0;
    let outputBuf = "";

    if (!window.Sk) {
      return {
        success: false,
        output: "",
        elapsed: "0.00",
        rawError: "Skulpt engine belum termuat. Pastikan koneksi internet aktif saat pertama membuka halaman.",
        errorFeedback: {
          title: "Mesin Python (Skulpt) Belum Siap",
          detail: "Pustaka Skulpt belum berhasil dimuat oleh browser.",
          solusi: "Periksa koneksi internet Anda lalu muat ulang (refresh) halaman browser."
        }
      };
    }

    // Hapus komentar/cek kosong
    if (!rawCode.trim()) {
      return {
        success: true,
        output: "(Editor kosong — silakan tulis kode Python terlebih dahulu)",
        elapsed: "0.00",
        rawError: null,
        errorFeedback: null
      };
    }

    window.Sk.configure({
      output: function (text) {
        outputBuf += text;
      },
      read: function (x) {
        if (window.Sk.builtinFiles === undefined || window.Sk.builtinFiles["files"][x] === undefined) {
          throw "File not found: '" + x + "'";
        }
        return window.Sk.builtinFiles["files"][x];
      },
      inputfun: function () {
        if (inputIdx < inputLines.length) {
          return inputLines[inputIdx++];
        }
        return "";
      },
      inputfunTakesPrompt: false,
      execLimit: 4000,
      __future__: window.Sk.python3
    });

    try {
      await window.Sk.misceval.asyncToPromise(function () {
        return window.Sk.importMainWithBody("<stdin>", false, rawCode, true);
      });
      const elapsed = ((performance.now() - start) / 1000).toFixed(2);
      return {
        success: true,
        output: outputBuf.replace(/\r\n/g, "\n").trimEnd(),
        elapsed,
        rawError: null,
        errorFeedback: null
      };
    } catch (err) {
      const elapsed = ((performance.now() - start) / 1000).toFixed(2);
      const rawError = err && err.toString ? err.toString() : String(err);
      return {
        success: false,
        output: outputBuf.replace(/\r\n/g, "\n").trimEnd(),
        elapsed,
        rawError,
        errorFeedback: translatePythonError(rawError, rawCode)
      };
    }
  }

  // 3. Pemeriksa Otomatis 30 Inline Lab Sandbox
  function normalizeOut(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  async function runUnitTests(code, testCases) {
    const cases = Array.isArray(testCases) ? testCases : [];
    if (cases.length === 0) {
      const r = await runPythonCode(code, "");
      return {
        passed: r.success,
        passedCount: r.success ? 1 : 0,
        totalCount: 1,
        score: r.success ? 100 : 0,
        lastRun: r,
        results: [{ nama: "Eksekusi Tanpa Error", passed: r.success, actual: r.output }]
      };
    }

    const results = [];
    let passedCount = 0;
    let lastRun = null;

    for (let i = 0; i < cases.length; i++) {
      const tc = cases[i];
      const runRes = await runPythonCode(code, tc.input || "");
      lastRun = runRes;
      let ok = false;
      if (runRes.success) {
        const normActual = normalizeOut(runRes.output);
        if (Array.isArray(tc.requiredTokens) && tc.requiredTokens.length > 0) {
          ok = tc.requiredTokens.every(function (tok) {
            return normActual.includes(normalizeOut(tok));
          });
        } else if (tc.expected !== undefined) {
          const normExp = normalizeOut(tc.expected);
          ok = normActual === normExp || normActual.includes(normExp);
        } else {
          ok = normActual.length > 0;
        }
      }
      if (ok) passedCount++;
      results.push({
        nama: tc.nama || `Uji Kasus #${i + 1}`,
        input: tc.input || "",
        expected: tc.expected || "",
        actual: runRes.output,
        passed: ok,
        errorFeedback: runRes.errorFeedback
      });
    }

    const score = Math.round((passedCount / cases.length) * 100);
    return {
      passed: passedCount === cases.length,
      passedCount,
      totalCount: cases.length,
      score,
      lastRun,
      results
    };
  }

  // 4. Evaluator 4 Logika Mini-Project Kasir PjBL
  async function evaluateCashierProject(code, customStdin) {
    const stdinToUse = customStdin && customStdin.trim() ? customStdin : "Mouse\n50000\n3";
    const runRes = await runPythonCode(code, stdinToUse);

    // Strip komentar agar pemeriksaan pola hanya melihat kode aktif
    const cleanCode = String(code || "")
      .split("\n")
      .map(function (ln) { return ln.replace(/#.*$/, ""); })
      .join("\n");

    const hasVarOrInput = /\binput\s*\(/.test(cleanCode) || /[a-zA-Z_]\w*\s*=/.test(cleanCode);
    const hasMath = /[\*\-\+]/.test(cleanCode);
    const hasIfElse = /\bif\b/.test(cleanCode);
    const hasPrintNum = runRes.success && /\bprint\s*\(/.test(cleanCode) && /\d+/.test(runRes.output || "");

    const checks = [
      {
        index: 1,
        label: "1. Variabel & input()",
        passed: hasVarOrInput,
        detail: hasVarOrInput
          ? "Terdeteksi penggunaan variabel / input() untuk menyimpan data transaksi."
          : "Belum ada variabel atau perintah input() untuk menyimpan nama/harga/jumlah barang."
      },
      {
        index: 2,
        label: "2. Hitung * dan -",
        passed: hasMath,
        detail: hasMath
          ? "Terdeteksi operasi perhitungan matematika (*, -, atau +) untuk menghitung total/diskon."
          : "Belum ada operasi hitung matematika (misal: harga * jml atau total - diskon)."
      },
      {
        index: 3,
        label: "3. Kondisi if-else",
        passed: hasIfElse,
        detail: hasIfElse
          ? "Terdeteksi struktur percabangan if/else untuk mengecek syarat diskon belanja."
          : "Belum ada percabangan if untuk menentukan potongan diskon."
      },
      {
        index: 4,
        label: "4. Struk print()",
        passed: hasPrintNum,
        detail: hasPrintNum
          ? `Program berjalan tanpa error (${runRes.elapsed} dtk) dan mencetak hasil perhitungan struk.`
          : !runRes.success
          ? "Program masih mengalami error saat dijalankan."
          : "Program belum menampilkan angka hasil perhitungan menggunakan print()."
      }
    ];

    const passedCount = checks.filter(function (c) { return c.passed; }).length;
    return {
      success: runRes.success,
      output: runRes.output,
      elapsed: runRes.elapsed,
      rawError: runRes.rawError,
      errorFeedback: runRes.errorFeedback,
      passedCount,
      totalCount: checks.length,
      allPassed: passedCount === checks.length,
      checks
    };
  }

  return {
    runPythonCode,
    runUnitTests,
    evaluateCashierProject,
    translatePythonError
  };
})();
