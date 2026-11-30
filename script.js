// Ganti isi bagian ini untuk mempersonalisasi kejutanmu.
const CONFIG = {
  partnerName: "bububbbb syangggg",
  pin: "11223",
  anniversaryDate: "2023-12-01T00:00:00",
  musicSrc: "ssstik.io_1794552957207.mp3",
  voiceNoteSrc: "voice-note.ogg",
  syncedLyrics: [
    { time: 0, text: "♪ Banda Neira — Sampai Jadi Debu" },
    { time: 7, text: "Badai tuan telah berlalu..." },
    { time: 15, text: "Salahkah ku menuntut mesra..." },
    { time: 22, text: "Tiap pagi menjelang kau di sampingku..." },
    { time: 29, text: "Ku aman ada bersamamu..." },
    { time: 35, text: "Selamanya..." },
    { time: 44, text: "Sampai kita tua, sampai jadi debu..." },
    { time: 51, text: "Ku di liang yang satu, ku di sebelahmu." },
    { time: 62, text: "♪ (alunan piano hangat untuk kita...)" },
    { time: 98, text: "Badai puan telah berlalu..." },
    { time: 106, text: "Salahkah ku menuntut mesra..." },
    { time: 113, text: "Tiap taufan menyerang kau di sampingku..." },
    { time: 120, text: "Kau aman ada bersamaku..." },
    { time: 126, text: "Selamanya..." },
    { time: 135, text: "Sampai kita tua, sampai jadi debu..." },
    { time: 142, text: "Ku di liang yang satu, ku di sebelahmu." }
  ],
  story: [
    { date: "1 DESEMBER 2023", title: "Hari ketika semuanya dimulai", text: "Dari obrolan sederhana di ig, sampai kita tentuin tanggal anniversary kita sama-sama di atas motor. Sampai saat ini, kita sudah anniversary yang ke 4, syang." },
    { date: "MOMEN KECIL KITA", title: "Tawa yang selalu kurindukan", text: "Candaan receh, jalan tanpa tujuan asalkan bisa lama-lama sama Bubub pakai motor, apalagi Supra getar itu, main ml dari senang sampe ga mau main karna takut bintang turun, samperin bubub ke unj supaya kita bisa pulang bareng dan jajan di sana walaupun di kreta sama di tj desek desekan asal sama bubub itu bahagia banget bub beneran candu bub. Ceritanya rasanya tidak akan pernah habis, Bub, sampai kapan pun." },
    { date: "HARI INI", title: "Masih kamu, tetap kamu, dan selama-lamanya tetap kamu pemenangnya, sayang", text: "Makasih ya, syang, udah sampai sejauh ini, Bub. Petualangan kita masih sangat panjang. Kamu tetap sama aku ya, sayang, sampai orang-orang berkata, “Keluarga kecil itu impian semua orang.”" }
  ],
  memorySpots: [
    { step: "01 · AWAL CERITA", name: "Obrolan Pertama di IG", tag: "Dari sapaan sederhana", story: "Dari chat ringan yang nggak pernah disangka bakal jadi alasan kita bertahan sejauh ini." },
    { step: "02 · ATAS MOTOR", name: "Supra Getar & Jalan Tanpa Tujuan", tag: "Saksi tanggal jadian", story: "Di atas motor ini kita nentuin tanggal anniversary, dan dari sini juga setiap jalan tanpa tujuan selalu terasa kurang lama asal bareng kamu." },
    { step: "03 · MEJA PERTAMA", name: "Mie Gacoan (Hari Rabu)", tag: "Deg-degan & canggung", story: "Masih sok santai padahal bingung mau ngomong apa. Tapi duduk di depan kamu hari itu langsung jadi salah satu momen favorit aku." },
    { step: "04 · RUTE PULANG", name: "UNJ, Kereta & TransJakarta", tag: "Desek-desekan yang candu", story: "Nyempetin samperin kamu ke UNJ, jajan bareng, lalu desek-desekan di kereta dan TJ—capeknya hilang semua kalau pulangnya sama kamu." },
    { step: "05 · BEDA SELERA", name: "Seblak Ceu Lula & Katsu Onichan", tag: "Dua selera, satu meja", story: "Kamu tim seblak, aku tim katsu. Beda selera tapi selalu berakhir makan bareng, saling nge-judge, dan ketawa bareng." },
    { step: "06 · SELANJUTNYA", name: "Gowet & Tempat-Tempat Baru", tag: "Masih panjang ceritanya", story: "Masih banyak tempat yang belum kita datangi bareng. Yang penting perginya tetap sama kamu, Bub." }
  ],
  openWhen: [
    {
      id: "kangen",
      label: "OPEN WHEN · 01",
      title: "Buka kalau kamu lagi kangen aku",
      body: "Hai Bubub,\n\nKalau hari ini kita lagi nggak bisa ketemu dan kamu lagi kangen, coba putar lagi lagu Banda Neira di atas dan lihat galeri kita sebentar ya. Aku mungkin lagi sibuk di sisi lain kota, tapi percayalah, di sela-sela aktivitas aku pun selalu ada kamu yang kepikiran.\n\nChat atau telepon aku kapan saja. Kamu nggak pernah mengganggu aku, selamanya nggak akan pernah."
    },
    {
      id: "capek",
      label: "OPEN WHEN · 02",
      title: "Buka kalau hari ini lagi capek banget",
      body: "Sayangku,\n\nHari ini boleh berat, boleh bikin kamu capek, tapi kamu nggak harus memikul semuanya sendirian. Tarik napas pelan-pelan, minum air putih, dan izinkan diri kamu istirahat.\n\nKalau dunia lagi berisik banget, pulanglah ke aku. Aku mungkin nggak selalu punya solusi instan, tapi aku selalu punya telinga buat dengerin semua cerita kamu dan pelukan yang siap nenangin kamu."
    },
    {
      id: "ngambek",
      label: "OPEN WHEN · 03",
      title: "Buka kalau kita lagi ngambek / berantem",
      body: "Bubub,\n\nKalau saat kamu buka surat ini kita lagi nggak baik-baik saja atau aku lagi bikin kamu kesal, maafin aku ya. Kadang aku masih suka ngeselin atau kurang peka.\n\nTapi tolong ingat satu hal: apa pun masalahnya, aku tetap di tim yang sama dengan kamu. Bukan aku lawan kamu, tapi kita berdua melawan masalahnya. Ayo baikan pelan-pelan, ya?"
    },
    {
      id: "pengingat",
      label: "OPEN WHEN · 04",
      title: "Buka kalau kamu lagi ragu sama dirimu sendiri",
      body: "Untuk kamu yang paling berharga,\n\nKalau suatu hari kamu ngerasa kurang cukup atau terlalu keras sama diri sendiri, lihatlah diri kamu lewat mataku. Kamu sabar, tulus, hangat, dan kehadiran kamu bikin hidup seseorang jadi jauh lebih berarti.\n\nAku bangga sama kamu—bukan cuma pas kamu berhasil, tapi juga di setiap langkah kecil kamu bertahan sampai hari ini."
    }
  ],
  reasons: [
    "Karena tawa receh kamu selalu berhasil ngubah hari yang biasa aja jadi hari yang paling aku tunggu.",
    "Karena walaupun kita beda selera—kamu seblak Ceu Lula, aku katsu Onichan—kamu tetap selalu mau duduk satu meja.",
    "Karena sesibuk apa pun, pulang bareng dan desek-desekan di kereta atau TJ sama kamu rasanya selalu menenangkan.",
    "Karena sabarnya kamu menghadapi aku waktu aku lagi ngeselin atau kurang peka.",
    "Karena di dekat kamu, aku nggak perlu pura-pura jadi orang lain—aku bisa jadi diriku sendiri sepenuhnya.",
    "Karena cara kamu bercerita panjang lebar tentang hal-hal kecil di hari kamu itu selalu bikin aku betah dengerin.",
    "Karena naik motor tanpa tujuan sama kamu aja udah cukup bikin aku lupa waktu.",
    "Karena kamu selalu berusaha bertahan dan milih aku lagi, bahkan setelah hari-hari yang sulit.",
    "Karena kamu bukan cuma pacar, tapi juga rumah paling nyaman tempat aku pulang.",
    "Karena ingat momen canggung pertama di Gacoan selalu bikin aku bersyukur kita pernah mulai semuanya.",
    "Karena bersamamu, aku jadi berani bermimpi tentang masa depan yang hangat dan sederhana.",
    "Karena sampai kapan pun, pemenangnya tetap kamu—sampai kita tua, sampai jadi debu."
  ],
  defaultBucketList: [
    { id: "b1", text: "Makan seblak Ceu Lula & katsu Onichan tanpa buru-buru", done: false, custom: false },
    { id: "b2", text: "Seharian seru-seruan berenang bareng ke Gowet", done: false, custom: false },
    { id: "b3", text: "Foto studio berdua buat nambah koleksi album kita", done: false, custom: false },
    { id: "b4", text: "Nonton film pilihan kamu dengan camilan lengkap", done: false, custom: false },
    { id: "b5", text: "Jalan sore santai pakai motor tanpa mikirin tujuan", done: false, custom: false },
    { id: "b6", text: "Terus tumbuh bareng sampai jadi keluarga kecil impian semua orang", done: false, custom: false }
  ],
  gallery: [
    { image: "photo1.jpg", detail: "Ada banyak hal sederhana yang terasa istimewa kalau dijalani bersamamu. Momen ini jadi pengingat kecil bahwa bahagia sering sesederhana itu." },
    { image: "photo2.jpg", detail: "Satu potongan kecil dari cerita panjang kita. Semoga selalu ada waktu untuk membuat kenangan baru seperti ini." },
    { image: "photo3.jpg", detail: "Aku ingin menyimpan hari-hari seperti ini: apa adanya, penuh tawa, dan terasa hangat karena ada kamu." },
    { image: "photo4.jpeg", detail: "Kadang foto sederhana bisa membawa pulang banyak rasa. Terima kasih sudah menjadi bagian paling nyaman dari hariku." },
    { image: "photo5.jpg", detail: "Salah satu kenangan manis yang ingin kuingat lama-lama. Semoga perjalanan kecil kita masih panjang." },
    { image: "photo6.jpg", detail: "Bersamamu, momen biasa pun punya cerita sendiri. Aku selalu bersyukur bisa mengumpulkan hari-hari seperti ini." },
    { image: "photo7.jpg", detail: "Ini bukan akhir album kita, cuma jeda sebelum kenangan-kenangan berikutnya. Aku sayang kamu." },
    { image: "photo8.jpeg", detail: "Satu lagi kenangan manis untuk melengkapi album kecil kita. Semoga masih banyak momen indah yang bisa kita simpan bersama." }
  ],
  letter: "Makasih ya, syang, udah hadir di dalam hidup aku. Aku suka semua hal kecil tentang kita: obrolan random panjang yang nggak kerasa waktunya, tawa yang tiba-tiba pecah tanpa alasan. Aku masih ingat pertama kali kita jalan ke Gacoan. Canggung, deg-degan, sok santai padahal dalam hati bingung mau ngomong apa. Tapi dari situ aku tahu, duduk di depan kamu saja sudah cukup bikin hari itu jadi salah satu hari favorit aku. Siapa sangka satu makan mi itu jadi awal dari begitu banyak cerita.\n\nHari-hari bersama kamu itu lucu. Kamu dengan seblak Ceu Lula-nya, aku dengan katsu Onichan. Selera kita beda, tempat favorit kita beda, tapi entah kenapa kita selalu menemukan cara untuk tetap makan bareng, saling nge-judge, dan saling ngetawain. Ternyata nggak harus sama untuk bisa cocok. Cukup selalu saling mau menunggu dan saling mau mencoba.\n\nKita harus saling bertumbuh, saling menguatkan, dan mengumpulkan banyak cerita baru, entah di meja Gacoan, di warung seblak Ceu Lula, atau di tempat katsu. Semoga setiap langkah ke depan selalu kita jalani berdua. Amin yang kenceng, Bub!",
  vouchers: [
    { icon: "🏊", title: "Berenang ke Gowet", detail: "Satu hari seru berenang bareng." },
    { icon: "🍲", title: "Seblak Ceu Lula", detail: "Makan seblak favorit Bubub." },
    { icon: "🎬", title: "Nonton bareng", detail: "Film pilihanmu, camilan dariku." },
    { icon: "🍲", title: "Baso Ujang", detail: "Makan baso bareng di Baso Ujang." },
    { icon: "🍛", title: "Katsu Onichan", detail: "Makan katsu favorit kita bareng." },
    { icon: "🤍", title: "Peluk sepuasnya", detail: "Bisa ditukar kapan pun kamu mau." }
  ]
};

const VOUCHER_STORAGE_KEY = "redeemedVouchers";
const OPENED_ENVELOPES_KEY = "openedEnvelopes";
const BUCKET_LIST_STORAGE_KEY = "coupleBucketList";
const JAR_READ_STORAGE_KEY = "memoryJarReadIndices";

function normalizeVoucherTitle(title) {
  return title === "Katsu Onican" ? "Katsu Onichan" : title;
}

function loadStringSet(key, transform) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    const items = Array.isArray(saved) ? saved.filter((item) => typeof item === "string") : [];
    return new Set(transform ? items.map(transform) : items);
  } catch {
    return new Set();
  }
}

const redeemedVouchers = loadStringSet(VOUCHER_STORAGE_KEY, normalizeVoucherTitle);
const openedEnvelopes = loadStringSet(OPENED_ENVELOPES_KEY);
const readJarIndices = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(JAR_READ_STORAGE_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter((n) => Number.isInteger(n) && n >= 0 && n < CONFIG.reasons.length) : []);
  } catch {
    return new Set();
  }
})();

let bucketItems = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(BUCKET_LIST_STORAGE_KEY) || "null");
    if (Array.isArray(saved) && saved.length) {
      return saved.filter((item) => item && typeof item.text === "string");
    }
  } catch {
    // fallback below
  }
  return CONFIG.defaultBucketList.map((item) => ({ ...item }));
})();

function saveBucketItems() {
  try {
    localStorage.setItem(BUCKET_LIST_STORAGE_KEY, JSON.stringify(bucketItems));
  } catch (error) {
    console.error("Bucket list tidak dapat disimpan:", error);
  }
}

function syncVoucherButtons() {
  document.querySelectorAll("#voucherGrid .voucher").forEach((button, index) => {
    const voucher = CONFIG.vouchers[index];
    const redeemed = redeemedVouchers.has(voucher.title);
    const scratched = button.dataset.scratched === "true";
    button.dataset.scratched = String(scratched);
    button.classList.toggle("redeemed", redeemed);
    const canvas = button.querySelector(".scratch-surface");
    const content = button.querySelector(".voucher-content");
    const claimButton = button.querySelector(".voucher-claim");
    if (canvas) canvas.hidden = scratched;
    content.setAttribute("aria-hidden", String(!scratched));
    claimButton.disabled = !scratched;
    claimButton.querySelector("small").textContent = redeemed ? "SUDAH DITUKAR ♡" : scratched ? "TUKAR KE WHATSAPP ♡" : "GOSOK UNTUK MEMBUKA";
  });
}

function paintScratchSurface(canvas, voucherNumber) {
  const bounds = canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(bounds.width * ratio);
  canvas.height = Math.round(bounds.height * ratio);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas scratch card tidak dapat dibuat.");
  context.scale(ratio, ratio);

  const gradient = context.createLinearGradient(0, 0, bounds.width, bounds.height);
  gradient.addColorStop(0, "#f5d399");
  gradient.addColorStop(0.45, "#d8a059");
  gradient.addColorStop(1, "#9a6337");
  context.fillStyle = gradient;
  context.fillRect(0, 0, bounds.width, bounds.height);

  context.fillStyle = "rgba(255, 246, 224, 0.25)";
  for (let x = 8; x < bounds.width; x += 17) {
    for (let y = 8; y < bounds.height; y += 17) {
      context.beginPath();
      context.arc(x, y, 1.1, 0, Math.PI * 2);
      context.fill();
    }
  }

  context.fillStyle = "#2b1b11";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "700 11px sans-serif";
  context.fillText("GOSOK KUPON INI ✦", bounds.width / 2, bounds.height / 2 - 12);
  context.font = "italic 17px Georgia, serif";
  context.fillText(`Kejutan #${voucherNumber}`, bounds.width / 2, bounds.height / 2 + 14);
}

function revealVoucher(card, canvas) {
  if (card.dataset.scratched === "true") return;
  const voucher = CONFIG.vouchers[Number(card.dataset.voucherIndex)];
  const redeemed = redeemedVouchers.has(voucher.title);
  card.dataset.scratched = "true";
  canvas.setAttribute("aria-hidden", "true");
  canvas.tabIndex = -1;
  canvas.classList.add("is-revealing");
  card.querySelector(".voucher-content").removeAttribute("aria-hidden");
  card.querySelector(".voucher-claim").disabled = redeemed;
  card.querySelector(".voucher-claim small").textContent = redeemed ? "SUDAH DITUKAR ♡" : "TUKAR KE WHATSAPP ♡";
  canvas.addEventListener("transitionend", (event) => {
    if (event.propertyName === "opacity") canvas.hidden = true;
  }, { once: true });
}

function initializeScratchCards() {
  document.querySelectorAll("#voucherGrid .scratch-surface").forEach((canvas) => {
    const card = canvas.closest(".voucher");
    if (canvas.dataset.initialized === "true") return;
    paintScratchSurface(canvas, Number(card.dataset.voucherIndex) + 1);
    canvas.dataset.initialized = "true";
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Canvas scratch card tidak dapat dibuat.");
    let drawing = false;
    let lastThresholdCheck = 0;
    const brushRadius = 22;

    function scratchAt(x, y) {
      context.globalCompositeOperation = "destination-out";
      context.beginPath();
      context.arc(x, y, brushRadius, 0, Math.PI * 2);
      context.fill();
    }

    function scratch(event) {
      const bounds = canvas.getBoundingClientRect();
      scratchAt(event.clientX - bounds.left, event.clientY - bounds.top);
      if (event.type === "pointerdown" || event.timeStamp - lastThresholdCheck >= 120) {
        lastThresholdCheck = event.timeStamp;
        checkScratchThreshold();
      }
    }

    function checkScratchThreshold() {
      if (card.dataset.scratched === "true") return;
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const stepX = Math.max(1, Math.floor(canvas.width / 80));
      const stepY = Math.max(1, Math.floor(canvas.height / 80));
      let total = 0;
      let cleared = 0;
      for (let y = Math.floor(stepY / 2); y < canvas.height; y += stepY) {
        for (let x = Math.floor(stepX / 2); x < canvas.width; x += stepX) {
          total += 1;
          if (pixels[(y * canvas.width + x) * 4 + 3] < 128) cleared += 1;
        }
      }
      if (total && cleared / total >= 0.45) revealVoucher(card, canvas);
    }

    canvas.addEventListener("pointerdown", (event) => {
      drawing = true;
      canvas.setPointerCapture(event.pointerId);
      scratch(event);
    });
    canvas.addEventListener("pointermove", (event) => {
      if (drawing) scratch(event);
    });
    canvas.addEventListener("pointerup", () => {
      drawing = false;
      checkScratchThreshold();
    });
    canvas.addEventListener("pointercancel", () => {
      drawing = false;
      checkScratchThreshold();
    });
    canvas.addEventListener("lostpointercapture", () => { drawing = false; });
    canvas.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const bounds = canvas.getBoundingClientRect();
        context.globalCompositeOperation = "destination-out";
        context.clearRect(0, 0, bounds.width * 0.5, bounds.height);
        checkScratchThreshold();
      }
    });
  });
}

const navSvg = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>',
  story: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  gallery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
  time: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
  letter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>',
  forYou: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/><path d="M9.5 11.5l1.7 1.7 3.3-3.3"/></svg>',
  vouchers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="M2 9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 0 0 3V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 0 0 0-3V9z"/><line x1="9" y1="7" x2="9" y2="17" stroke-dasharray="2 2"/></svg>',
  media: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  surprise: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>'
};

const menu = [
  { id: "home", icon: navSvg.home, label: "Home" },
  { id: "story", icon: navSvg.story, label: "Story" },
  { id: "gallery", icon: navSvg.gallery, label: "Galeri" },
  { id: "time", icon: navSvg.time, label: "Waktu" },
  { id: "letter", icon: navSvg.letter, label: "Surat" },
  { id: "forYou", icon: navSvg.forYou, label: "Untukmu" },
  { id: "vouchers", icon: navSvg.vouchers, label: "Voucher" },
  { id: "media", icon: navSvg.media, label: "Pesan" },
  { id: "surprise", icon: navSvg.surprise, label: "Kejutan" }
];

const $ = (selector) => document.querySelector(selector);
let enteredPin = "";
let letterTimer;
let galleryIndex = 0;
let galleryAutoRotateTimerId = null;
let galleryTouchResumeTimerId = null;
let galleryPointerStart = null;
let galleryIsHovered = false;
let galleryHasFocus = false;
let gallerySwipeOccurred = false;
let activeSpotIndex = 0;
let activeLyricIndex = -1;
let musicStartFailed = false;
const visitedSections = new Set(["home"]);
const JIGSAW_GRID_SIZE = 3;
const JIGSAW_PIECE_COUNT = JIGSAW_GRID_SIZE * JIGSAW_GRID_SIZE;
const JIGSAW_MASTER_SIZE = 1200;
const JIGSAW_PHOTO_CELLS = [0, 1, 2, 3, 5, 6, 7, 8];
let memoryPuzzleUnlocked = false;
let memoryPuzzleStarted = false;
let memoryPuzzleCompleted = false;
let jigsawLoading = false;
let jigsawImages = [];
let jigsawPieces = [];
let jigsawMetrics = null;
let jigsawTabs = { horizontal: [], vertical: [] };
let jigsawDrag = null;
let jigsawHintCell = null;
let jigsawResizeTimerId = null;

function renderSpots() {
  $("#spotsGrid").innerHTML = CONFIG.memorySpots.map((spot, index) => `
    <button type="button" class="spot-chip${index === activeSpotIndex ? " is-active" : ""}" data-spot-index="${index}">
      <span class="spot-step">${escapeHTML(spot.step)}</span>
      <span class="spot-name">${escapeHTML(spot.name)}</span>
      <span class="spot-tag">${escapeHTML(spot.tag)}</span>
    </button>
  `).join("");
  const current = CONFIG.memorySpots[activeSpotIndex];
  if (current) {
    $("#spotDetailCard").innerHTML = `
      <span class="eyebrow">${escapeHTML(current.step)}</span>
      <h4>${escapeHTML(current.name)}</h4>
      <p>${escapeHTML(current.story)}</p>
    `;
  }
}

function renderOpenWhen() {
  $("#openWhenGrid").innerHTML = CONFIG.openWhen.map((item) => {
    const opened = openedEnvelopes.has(item.id);
    return `
      <button type="button" class="open-when-card${opened ? " is-opened" : ""}" data-open-when="${escapeAttribute(item.id)}">
        <div class="open-when-top">
          <span class="open-when-wax" aria-hidden="true">♥</span>
          <span class="open-when-status">${opened ? "SUDAH DIBUKA ✓" : "KETUK AMPLOP"}</span>
        </div>
        <h4>${escapeHTML(item.title)}</h4>
        <span class="open-when-cta">Buka pesan →</span>
      </button>
    `;
  }).join("");
}

function renderBucketList() {
  const container = $("#bucketList");
  container.innerHTML = bucketItems.map((item, index) => `
    <div class="bucket-item${item.done ? " is-done" : ""}" data-bucket-index="${index}">
      <label class="bucket-check">
        <input type="checkbox" ${item.done ? "checked" : ""}>
        <span>${escapeHTML(item.text)}</span>
      </label>
      ${item.custom ? `<button type="button" class="bucket-remove" aria-label="Hapus impian ini">×</button>` : ""}
    </div>
  `).join("");
}

function updateJarProgress() {
  $("#jarProgress").textContent = `${readJarIndices.size} / ${CONFIG.reasons.length} dibuka`;
}

function drawMemoryReason() {
  const unread = CONFIG.reasons.map((_, i) => i).filter((i) => !readJarIndices.has(i));
  const pool = unread.length ? unread : CONFIG.reasons.map((_, i) => i);
  const pickedIndex = pool[Math.floor(Math.random() * pool.length)];
  readJarIndices.add(pickedIndex);
  try {
    localStorage.setItem(JAR_READ_STORAGE_KEY, JSON.stringify([...readJarIndices]));
  } catch {
    // ignore storage errors
  }
  const jar = $("#memoryJarBtn");
  jar.classList.remove("is-shaking");
  void jar.offsetWidth;
  jar.classList.add("is-shaking");
  $("#jarNoteText").textContent = `“${CONFIG.reasons[pickedIndex]}”`;
  updateJarProgress();
}

function renderContent() {
  $("#partnerName").textContent = CONFIG.partnerName;
  $("#letterName").textContent = CONFIG.partnerName;
  const start = new Date(CONFIG.anniversaryDate);
  $("#sinceDate").textContent = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(start);
  $("#todayLabel").textContent = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date()).toUpperCase();
  $("#letterDate").textContent = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
  $("#timeline").innerHTML = CONFIG.story.map((item) => `
    <article class="timeline-item"><span class="timeline-dot"></span><span class="timeline-date">${escapeHTML(item.date)}</span>
    <h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></article>`).join("");
  renderSpots();
  renderOpenWhen();
  renderBucketList();
  updateJarProgress();
  $("#galleryTrack").innerHTML = CONFIG.gallery.map((item, index) => `
    <button class="polaroid" type="button" data-index="${index}" aria-label="Tampilkan foto di tengah">
      <span class="polaroid-image"><img src="${escapeAttribute(item.image)}" alt="" loading="lazy"></span></button>`).join("");
  $("#voucherGrid").innerHTML = CONFIG.vouchers.map((voucher, index) => `
    <article class="voucher" data-voucher-index="${index}" data-scratched="false">
      <span class="voucher-art" aria-hidden="true"><span class="voucher-art-icon">${escapeHTML(voucher.icon)}</span><span class="voucher-art-sparkle">✦</span></span>
      <canvas class="scratch-surface" role="button" tabindex="0" aria-label="Gosok kupon ini untuk membuka ${escapeAttribute(voucher.title)}, kejutan nomor ${index + 1}"></canvas>
      <div class="voucher-content"><h3>${escapeHTML(voucher.title)}</h3>
      <span class="voucher-detail">${escapeHTML(voucher.detail)}</span>
      <button class="voucher-claim" type="button" disabled><small>GOSOK UNTUK MEMBUKA</small></button></div>
    </article>`).join("");
  $("#bottomNav").innerHTML = menu.map((item) => `
    <button type="button" class="nav-item${item.id === "home" ? " active" : ""}" data-go="${item.id}" aria-label="${item.label}"${item.id === "home" ? ' aria-current="page"' : ""}>
      <span class="nav-icon">${item.icon}</span><span class="nav-label">${item.label}</span></button>`).join("");
  $("#backgroundMusic").src = CONFIG.musicSrc;
  $("#voiceNote").src = CONFIG.voiceNoteSrc;
  if (CONFIG.voiceNoteSrc) $("#mediaHint").textContent = "Tekan tombol play untuk mendengarkan pesan kecil dariku.";
  const totalDays = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000)).toLocaleString("id-ID");
  $("#homeDays").textContent = totalDays;
  $("#promiseDays").textContent = totalDays;
  $("#galleryCounter").textContent = `1 / ${CONFIG.gallery.length}`;
  updatePuzzleChapterProgress();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function escapeAttribute(value) {
  return escapeHTML(value).replace(/`/g, "&#96;");
}

function updatePinDisplay() {
  document.querySelectorAll(".pin-dot").forEach((dot, index) => dot.classList.toggle("filled", index < enteredPin.length));
  $("#pinDisplay").setAttribute("aria-label", `${enteredPin.length} dari ${CONFIG.pin.length} angka dimasukkan`);
}

function updateMusicButtonState(playing) {
  $("#musicButton").classList.toggle("is-playing", playing);
  $("#musicButton").setAttribute("aria-label", playing ? "Jeda musik" : "Putar musik");
  $(".music-label").textContent = playing ? "Banda Neira — Sampai Jadi Debu" : "Putar: Sampai Jadi Debu";
  if (playing) {
    $("#lyricStrip").hidden = false;
    updateSyncedLyric();
  }
}

function updateSyncedLyric() {
  const audio = $("#backgroundMusic");
  const t = audio.currentTime || 0;
  let idx = 0;
  for (let i = 1; i < CONFIG.syncedLyrics.length; i += 1) {
    if (t < CONFIG.syncedLyrics[i].time) break;
    idx = i;
  }
  if (idx === activeLyricIndex) return;
  activeLyricIndex = idx;
  const el = $("#lyricText");
  el.classList.add("is-changing");
  window.setTimeout(() => {
    el.textContent = CONFIG.syncedLyrics[idx].text;
    el.classList.remove("is-changing");
  }, 180);
}

$("#backgroundMusic").addEventListener("timeupdate", updateSyncedLyric);

function startBackgroundMusic() {
  $("#backgroundMusic").play().then(() => {
    musicStartFailed = false;
    updateMusicButtonState(true);
  }).catch((error) => {
    musicStartFailed = true;
    updateMusicButtonState(false);
    console.error("Gagal memutar musik:", error);
    if (!$("#siteShell").hidden) showToast("Musik belum dapat diputar otomatis. Tekan tombol lagu di atas ♫");
  });
}

$("#voiceNote").addEventListener("play", () => {
  const backgroundMusic = $("#backgroundMusic");
  backgroundMusic.volume = 0.15;
  if (backgroundMusic.paused) startBackgroundMusic();
});

function restoreBackgroundMusicVolume() {
  $("#backgroundMusic").volume = 1;
}

$("#voiceNote").addEventListener("pause", restoreBackgroundMusicVolume);
$("#voiceNote").addEventListener("ended", restoreBackgroundMusicVolume);

const voiceTranscript = [
  { time: 0, text: "Halo Bubub sayangku, cintaku, manisku..." },
  { time: 6, text: "Aku sengaja nyisain bagian ini buat suara aku sendiri, karena rasanya lebih jujur kalau kamu dengar langsung." },
  { time: 24, text: "Aku masih ingat pertama kali kita ke Gacoan hari Rabu... aku masih canggung dan bingung mau ngomong apa." },
  { time: 48, text: "Tapi sekarang aku sadar, duduk diam aja sama kamu udah terasa cukup banget sambil dengerin cerita kamu." },
  { time: 62, text: "Makasih ya sayang buat semua hal kecil, tawa receh kita, dan sabarnya kamu sama aku kalau aku ngeselin." },
  { time: 92, text: "Aku nggak janji jadi orang yang sempurna, tapi aku janji akan terus berusaha supaya kamu selalu merasa pulang kalau sama aku." },
  { time: 113, text: "Aku berusaha jadi rumah kamu, tempat curhat kamu, tempat yang aman buat kamu." },
  { time: 125, text: "Untuk hari ini dan hari-hari kita nanti, aku mau kamu tetap di samping aku. Aku sayang kamu, Bub. Bye-bye." }
];
let activeTranscriptIndex = -1;

function formatAudioTime(seconds) {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(safeSeconds / 60)}:${String(safeSeconds % 60).padStart(2, "0")}`;
}

function updateAudioTranscript() {
  const currentTime = $("#voiceNote").currentTime;
  let transcriptIndex = 0;
  for (let index = 1; index < voiceTranscript.length; index += 1) {
    if (currentTime < voiceTranscript[index].time) break;
    transcriptIndex = index;
  }
  if (transcriptIndex === activeTranscriptIndex) return;
  activeTranscriptIndex = transcriptIndex;
  $("#audioTranscript").textContent = voiceTranscript[transcriptIndex].text;
}

function syncVoicePlayer() {
  const audio = $("#voiceNote");
  const playing = !audio.paused && !audio.ended;
  $("#voiceToggle").classList.toggle("is-playing", playing);
  $("#voiceToggle").setAttribute("aria-label", playing ? "Jeda pesan suara" : "Putar pesan suara");
  $("#voiceToggle span").textContent = playing ? "Ⅱ" : "▶";
  $(".voice-card").classList.toggle("is-playing", playing);
}

function updateVoiceProgress() {
  const audio = $("#voiceNote");
  const seek = $("#audioSeek");
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  seek.disabled = !duration;
  seek.max = String(duration || 100);
  seek.value = String(duration ? audio.currentTime : 0);
  $("#audioCurrentTime").textContent = formatAudioTime(audio.currentTime);
  $("#audioDuration").textContent = formatAudioTime(duration);
  updateAudioTranscript();
}

$("#voiceToggle").addEventListener("click", async () => {
  const audio = $("#voiceNote");
  if (!CONFIG.voiceNoteSrc) {
    showToast("Tambahkan file suara di pengaturan script.js ♫");
    return;
  }
  try {
    if (audio.paused) await audio.play();
    else audio.pause();
    syncVoicePlayer();
  } catch (error) {
    const unsupported = audio.error?.code === 4 || error.name === "NotSupportedError";
    $("#mediaHint").textContent = unsupported
      ? "Browser ini tidak mendukung format voice-note.ogg. Gunakan versi MP3 atau M4A agar pesan bisa diputar."
      : "Pesan suara belum dapat diputar. Periksa file voice-note.ogg.";
    showToast(unsupported ? "Format pesan suara ini belum didukung browser." : "Pesan suara tidak dapat diputar. Periksa file audio.");
    console.error("Gagal memutar pesan suara:", error);
  }
});

$("#audioSeek").addEventListener("input", (event) => {
  const audio = $("#voiceNote");
  if (!Number.isFinite(audio.duration)) return;
  audio.currentTime = Number(event.target.value);
  updateVoiceProgress();
});
$("#voiceNote").addEventListener("loadedmetadata", updateVoiceProgress);
$("#voiceNote").addEventListener("timeupdate", updateVoiceProgress);
$("#voiceNote").addEventListener("play", syncVoicePlayer);
$("#voiceNote").addEventListener("pause", syncVoicePlayer);
$("#voiceNote").addEventListener("ended", syncVoicePlayer);
$("#voiceNote").addEventListener("error", () => {
  $("#mediaHint").textContent = $("#voiceNote").error?.code === 4
    ? "Browser ini tidak mendukung format voice-note.ogg. Gunakan versi MP3 atau M4A agar pesan bisa diputar."
    : "Pesan suara belum dapat dimuat. Periksa file voice-note.ogg.";
});
$("#audioWaveform").innerHTML = Array.from({ length: 28 }, (_, index) => {
  const height = 8 + ((index * 17 + 11) % 17);
  return `<span style="--bar-height:${height}px;--bar-delay:${-index * 37}ms"></span>`;
}).join("");
updateAudioTranscript();

function submitPin() {
  if (enteredPin.length !== CONFIG.pin.length) return;
  if (enteredPin === CONFIG.pin) {
    $("#pinError").textContent = "";
    startBackgroundMusic();
    $("#lockScreen").hidden = true;
    $("#countdownScreen").hidden = false;
    let count = 4;
    const number = $("#countNumber");
    const timer = window.setInterval(() => {
      count -= 1;
      if (count > 0) {
        number.textContent = String(count);
        number.style.animation = "none";
        requestAnimationFrame(() => { number.style.animation = ""; });
      } else {
        window.clearInterval(timer);
        $("#countdownScreen").hidden = true;
        $("#siteShell").hidden = false;
        if (musicStartFailed) showToast("Musik belum dapat diputar otomatis. Tekan tombol lagu di atas ♫");
        startConfetti();
        startLetterTyping(false);
      }
    }, 1000);
    return;
  }
  $("#pinError").textContent = "Belum tepat, coba ingat lagi ya ♡";
  $("#keypad").classList.remove("shake");
  void $("#keypad").offsetWidth;
  $("#keypad").classList.add("shake");
  enteredPin = "";
  updatePinDisplay();
}

$("#keypad").addEventListener("click", (event) => {
  const button = event.target.closest("[data-key]");
  if (!button) return;
  const key = button.dataset.key;
  if (key === "delete") enteredPin = enteredPin.slice(0, -1);
  else if (enteredPin.length < CONFIG.pin.length) enteredPin += key;
  $("#pinError").textContent = "";
  updatePinDisplay();
  if (enteredPin.length === CONFIG.pin.length) submitPin();
});

document.addEventListener("keydown", (event) => {
  if (!$("#lockScreen").hidden) {
    if (/^\d$/.test(event.key) && enteredPin.length < CONFIG.pin.length) {
      enteredPin += event.key;
      updatePinDisplay();
      if (enteredPin.length === CONFIG.pin.length) submitPin();
    } else if (event.key === "Backspace") {
      enteredPin = enteredPin.slice(0, -1);
      updatePinDisplay();
    }
    return;
  }
  if ($("#lightbox").open) {
    if (event.key === "ArrowLeft") showLightbox((galleryIndex + CONFIG.gallery.length - 1) % CONFIG.gallery.length);
    else if (event.key === "ArrowRight") showLightbox((galleryIndex + 1) % CONFIG.gallery.length);
  }
});

function startConfetti() {
  const layer = $("#confettiLayer");
  const colors = ["#e6b16a", "#f5cd91", "#d9787e", "#f7efe5", "#c77b3e"];
  for (let i = 0; i < 85; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 1.2}s`;
    piece.style.animationDuration = `${2.5 + Math.random() * 2}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    layer.append(piece);
    window.setTimeout(() => piece.remove(), 5200);
  }
}

function updatePuzzleChapterProgress() {
  const totalChapters = document.querySelectorAll(".section-view").length;
  $("#chapterProgress").textContent = `${visitedSections.size} / ${totalChapters}`;
  $("#chapterStepProgress").textContent = `BAB ${visitedSections.size} DARI ${totalChapters}`;
}

function unlockMemoryPuzzle() {
  if (memoryPuzzleUnlocked) return;
  memoryPuzzleUnlocked = true;
  $("#memoryVault").classList.add("is-unlocked");
  $("#heroPuzzleButton").disabled = false;
  $("#finalPuzzleButton").disabled = false;
}

function loadPuzzleImage(path) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image), { once: true });
    image.addEventListener("error", () => reject(new Error(`Foto puzzle gagal dimuat: ${path}`)), { once: true });
    image.src = path;
  });
}

function drawImageCover(context, image, x, y, width, height) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  const sourceX = (image.naturalWidth - sourceWidth) / 2;
  const sourceY = (image.naturalHeight - sourceHeight) / 2;
  context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
}

function drawJigsawMaster() {
  const canvas = $("#memoryPuzzleMasterCanvas");
  canvas.width = JIGSAW_MASTER_SIZE;
  canvas.height = JIGSAW_MASTER_SIZE;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas tidak tersedia untuk membuat mozaik puzzle.");

  const tileSize = JIGSAW_MASTER_SIZE / JIGSAW_GRID_SIZE;
  context.fillStyle = "#100b08";
  context.fillRect(0, 0, canvas.width, canvas.height);

  jigsawImages.forEach((image, imageIndex) => {
    const cell = JIGSAW_PHOTO_CELLS[imageIndex];
    const row = Math.floor(cell / JIGSAW_GRID_SIZE);
    const column = cell % JIGSAW_GRID_SIZE;
    drawImageCover(context, image, column * tileSize, row * tileSize, tileSize, tileSize);
  });

  const centerX = tileSize;
  const centerY = tileSize;
  const center = context.createLinearGradient(centerX, centerY, centerX + tileSize, centerY + tileSize);
  center.addColorStop(0, "#3b2411");
  center.addColorStop(0.5, "#19100b");
  center.addColorStop(1, "#4a2d15");
  context.fillStyle = center;
  context.fillRect(centerX, centerY, tileSize, tileSize);
  context.strokeStyle = "rgba(245, 205, 145, 0.68)";
  context.lineWidth = 5;
  context.strokeRect(centerX + 24, centerY + 24, tileSize - 48, tileSize - 48);
  context.beginPath();
  context.arc(centerX + tileSize / 2, centerY + tileSize * 0.42, tileSize * 0.25, 0, Math.PI * 2);
  context.strokeStyle = "rgba(230, 177, 106, 0.46)";
  context.lineWidth = 3;
  context.stroke();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#f5cd91";
  context.shadowColor = "rgba(245, 205, 145, 0.75)";
  context.shadowBlur = 22;
  context.font = `bold ${Math.round(tileSize * 0.25)}px Georgia, serif`;
  context.fillText("♥", centerX + tileSize / 2, centerY + tileSize * 0.42);
  context.shadowBlur = 0;
  context.font = `600 ${Math.round(tileSize * 0.075)}px Georgia, serif`;
  context.fillText("Pajoy & Bubub", centerX + tileSize / 2, centerY + tileSize * 0.76);
}

function getJigsawMetrics() {
  const workspaceRect = $("#jigsawWorkspace").getBoundingClientRect();
  const boardRect = $("#jigsawBoard").getBoundingClientRect();
  const trayRect = $("#jigsawPieceTray").getBoundingClientRect();
  const boardSize = boardRect.width;
  return {
    boardSize,
    tileSize: boardSize / JIGSAW_GRID_SIZE,
    tabSize: Math.min((boardSize / JIGSAW_GRID_SIZE) * 0.17, 23),
    boardX: boardRect.left - workspaceRect.left,
    boardY: boardRect.top - workspaceRect.top,
    trayX: trayRect.left - workspaceRect.left,
    trayY: trayRect.top - workspaceRect.top,
    trayWidth: trayRect.width,
    trayHeight: trayRect.height
  };
}

function drawBoardSilhouette(metrics) {
  const canvas = $("#jigsawBoardSilhouette");
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(metrics.boardSize * pixelRatio);
  canvas.height = Math.round(metrics.boardSize * pixelRatio);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas tidak tersedia untuk papan puzzle.");
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.drawImage($("#memoryPuzzleMasterCanvas"), 0, 0, metrics.boardSize, metrics.boardSize);
}

function randomJigsawSigns(rowCount, columnCount) {
  return Array.from({ length: rowCount }, () => Array.from(
    { length: columnCount },
    () => Math.random() < 0.5 ? -1 : 1
  ));
}

function getJigsawEdges(cell) {
  const row = Math.floor(cell / JIGSAW_GRID_SIZE);
  const column = cell % JIGSAW_GRID_SIZE;
  return {
    top: row === 0 ? 0 : -jigsawTabs.vertical[row - 1][column],
    right: column === JIGSAW_GRID_SIZE - 1 ? 0 : jigsawTabs.horizontal[row][column],
    bottom: row === JIGSAW_GRID_SIZE - 1 ? 0 : jigsawTabs.vertical[row][column],
    left: column === 0 ? 0 : -jigsawTabs.horizontal[row][column - 1]
  };
}

function appendJigsawEdge(path, startX, startY, endX, endY, normalX, normalY, sign, tabSize) {
  const deltaX = endX - startX;
  const deltaY = endY - startY;
  const length = Math.hypot(deltaX, deltaY);
  if (!sign) {
    path.lineTo(endX, endY);
    return;
  }

  const tangentX = deltaX / length;
  const tangentY = deltaY / length;
  const depth = tabSize * 1.45;
  const point = (along, outward) => [
    startX + tangentX * length * along + normalX * outward * sign,
    startY + tangentY * length * along + normalY * outward * sign
  ];
  const begin = point(0.3, 0);
  path.lineTo(begin[0], begin[1]);
  const neckStart = point(0.43, depth * 0.42);
  path.bezierCurveTo(...point(0.37, 0), ...point(0.37, depth * 0.42), ...neckStart);
  const tip = point(0.5, depth);
  path.bezierCurveTo(...point(0.46, depth * 0.42), ...point(0.43, depth), ...tip);
  const neckEnd = point(0.57, depth * 0.42);
  path.bezierCurveTo(...point(0.57, depth), ...point(0.54, depth * 0.42), ...neckEnd);
  const finish = point(0.7, 0);
  path.bezierCurveTo(...point(0.63, depth * 0.42), ...point(0.63, 0), ...finish);
  path.lineTo(endX, endY);
}

function createJigsawPath(cell, metrics) {
  const { tileSize, tabSize } = metrics;
  const edges = getJigsawEdges(cell);
  const left = tabSize;
  const top = tabSize;
  const right = left + tileSize;
  const bottom = top + tileSize;
  const path = new Path2D();
  path.moveTo(left, top);
  appendJigsawEdge(path, left, top, right, top, 0, -1, edges.top, tabSize);
  appendJigsawEdge(path, right, top, right, bottom, 1, 0, edges.right, tabSize);
  appendJigsawEdge(path, right, bottom, left, bottom, 0, 1, edges.bottom, tabSize);
  appendJigsawEdge(path, left, bottom, left, top, -1, 0, edges.left, tabSize);
  path.closePath();
  return path;
}

function drawJigsawPiece(piece, metrics) {
  const canvas = piece.canvas;
  const pieceSize = metrics.tileSize + metrics.tabSize * 2;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.ceil(pieceSize * pixelRatio);
  canvas.height = Math.ceil(pieceSize * pixelRatio);
  canvas.style.width = `${pieceSize}px`;
  canvas.style.height = `${pieceSize}px`;
  canvas.style.left = `${-metrics.tabSize}px`;
  canvas.style.top = `${-metrics.tabSize}px`;
  piece.element.style.width = `${metrics.tileSize}px`;
  piece.element.style.height = `${metrics.tileSize}px`;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas tidak tersedia untuk membuat kepingan puzzle.");
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  const path = createJigsawPath(piece.cell, metrics);
  const row = Math.floor(piece.cell / JIGSAW_GRID_SIZE);
  const column = piece.cell % JIGSAW_GRID_SIZE;

  context.save();
  context.translate(0, 2);
  context.shadowColor = "rgba(0, 0, 0, 0.48)";
  context.shadowBlur = 7;
  context.fillStyle = "#100b08";
  context.fill(path);
  context.restore();

  context.save();
  context.clip(path);
  context.drawImage(
    $("#memoryPuzzleMasterCanvas"),
    metrics.tabSize - column * metrics.tileSize,
    metrics.tabSize - row * metrics.tileSize,
    metrics.boardSize,
    metrics.boardSize
  );
  context.restore();

  context.save();
  context.lineJoin = "round";
  context.lineWidth = 1.5;
  context.strokeStyle = "rgba(255, 242, 216, 0.72)";
  context.stroke(path);
  context.lineWidth = 2.5;
  context.strokeStyle = "rgba(72, 43, 20, 0.45)";
  context.stroke(path);
  context.restore();
}

function setJigsawPiecePosition(piece, left, top) {
  piece.left = left;
  piece.top = top;
  piece.element.style.left = `${left}px`;
  piece.element.style.top = `${top}px`;
}

function shuffleArray(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function shuffleMemoryPuzzle() {
  if (!jigsawPieces.length) return;
  const metrics = getJigsawMetrics();
  if (!metrics.boardSize || !metrics.trayWidth || !metrics.trayHeight) return;
  jigsawMetrics = metrics;
  drawBoardSilhouette(metrics);
  const traySlots = shuffleArray(Array.from({ length: JIGSAW_PIECE_COUNT }, (_, index) => index));

  jigsawPieces.forEach((piece, index) => {
    const slot = traySlots[index];
    const row = Math.floor(slot / JIGSAW_GRID_SIZE);
    const column = slot % JIGSAW_GRID_SIZE;
    const slotWidth = metrics.trayWidth / JIGSAW_GRID_SIZE;
    const slotHeight = metrics.trayHeight / JIGSAW_GRID_SIZE;
    const jitterX = (Math.random() - 0.5) * Math.min(14, slotWidth * 0.1);
    const jitterY = (Math.random() - 0.5) * Math.min(12, slotHeight * 0.08);

    piece.placed = false;
    piece.element.classList.remove("is-placed", "is-hinted", "is-dragging");
    piece.element.style.pointerEvents = "";
    piece.element.tabIndex = 0;
    piece.element.setAttribute("aria-label", `Seret keping puzzle ${index + 1} ke siluet yang cocok`);
    piece.element.style.zIndex = String(10 + index);
    setJigsawPiecePosition(
      piece,
      metrics.trayX + column * slotWidth + (slotWidth - metrics.tileSize) / 2 + jitterX,
      metrics.trayY + row * slotHeight + (slotHeight - metrics.tileSize) / 2 + jitterY
    );
    drawJigsawPiece(piece, metrics);
  });

  $("#jigsawBoardSlots").querySelectorAll("span").forEach((slot) => {
    slot.classList.remove("is-filled", "is-hinted");
  });
  jigsawHintCell = null;
  memoryPuzzleCompleted = false;
  $("#memoryPuzzleComplete").hidden = true;
  $("#memoryPuzzleProgress").textContent = "0 / 9 keping terpasang";
  $("#memoryPuzzleMessage").textContent = "Seret setiap keping dari area bawah ke siluet yang cocok.";
  $("#memoryPuzzleHint").disabled = false;
}

function createJigsawPieces(metrics) {
  jigsawTabs = {
    horizontal: randomJigsawSigns(JIGSAW_GRID_SIZE, JIGSAW_GRID_SIZE - 1),
    vertical: randomJigsawSigns(JIGSAW_GRID_SIZE - 1, JIGSAW_GRID_SIZE)
  };
  const workspace = $("#jigsawWorkspace");
  const slots = $("#jigsawBoardSlots").children;
  Array.from(slots).forEach((slot, index) => { slot.dataset.cell = String(index); });

  jigsawPieces = Array.from({ length: JIGSAW_PIECE_COUNT }, (_, cell) => {
    const button = document.createElement("button");
    button.className = "jigsaw-piece";
    button.type = "button";
    button.dataset.cell = String(cell);
    button.setAttribute("aria-keyshortcuts", "Enter Space");
    button.setAttribute("aria-label", `Seret keping puzzle ${cell + 1} ke siluet yang cocok`);
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    button.append(canvas);
    workspace.append(button);
    const piece = { cell, element: button, canvas, placed: false, left: 0, top: 0 };
    drawJigsawPiece(piece, metrics);
    return piece;
  });
}

function renderHeroPuzzleMosaic() {
  const canvas = $("#heroMosaic");
  canvas.width = 900;
  canvas.height = 1100;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas tidak tersedia untuk menampilkan mozaik di beranda.");
  const sourceCropWidth = JIGSAW_MASTER_SIZE * (canvas.width / canvas.height);
  const sourceX = (JIGSAW_MASTER_SIZE - sourceCropWidth) / 2;
  context.drawImage(
    $("#memoryPuzzleMasterCanvas"),
    sourceX,
    0,
    sourceCropWidth,
    JIGSAW_MASTER_SIZE,
    0,
    0,
    canvas.width,
    canvas.height
  );
}

function completeMemoryPuzzle() {
  memoryPuzzleCompleted = true;
  jigsawHintCell = null;
  $("#memoryPuzzleProgress").textContent = "9 / 9 keping terpasang";
  $("#memoryPuzzleMessage").textContent = "Semua keping sudah menyatu. Mozaik kenangan kita utuh ♡";
  $("#memoryPuzzleComplete").hidden = false;
  $("#memoryPuzzleHint").disabled = true;
  $("#jigsawBoardSlots").querySelectorAll("span").forEach((slot) => slot.classList.remove("is-hinted"));
  renderHeroPuzzleMosaic();
  $("#memoryVault").hidden = true;
  $("#heroMosaic").hidden = false;
  $("#heroPortraitFrame").classList.add("is-complete");
  startConfetti();
}

function placeJigsawPiece(piece) {
  if (piece.placed) return;
  const metrics = getJigsawMetrics();
  const row = Math.floor(piece.cell / JIGSAW_GRID_SIZE);
  const column = piece.cell % JIGSAW_GRID_SIZE;
  piece.placed = true;
  piece.element.classList.remove("is-hinted", "is-dragging");
  piece.element.classList.add("is-placed");
  piece.element.style.pointerEvents = "none";
  piece.element.tabIndex = -1;
  piece.element.style.zIndex = String(30 + piece.cell);
  piece.element.setAttribute("aria-label", `Keping puzzle ${piece.cell + 1} sudah terpasang`);
  setJigsawPiecePosition(
    piece,
    metrics.boardX + column * metrics.tileSize,
    metrics.boardY + row * metrics.tileSize
  );
  $("#jigsawBoardSlots").children[piece.cell].classList.add("is-filled");
  $("#jigsawBoardSlots").children[piece.cell].classList.remove("is-hinted");
  jigsawPieces.forEach((item) => item.element.classList.remove("is-hinted"));
  jigsawHintCell = null;
  $("#jigsawBoardSlots").querySelectorAll("span").forEach((slot) => slot.classList.remove("is-hinted"));
  const placedCount = jigsawPieces.filter((item) => item.placed).length;
  $("#memoryPuzzleProgress").textContent = `${placedCount} / 9 keping terpasang`;
  $("#memoryPuzzleMessage").textContent = placedCount === JIGSAW_PIECE_COUNT
    ? "Semua keping sudah menyatu. Mozaik kenangan kita utuh ♡"
    : "Pas! Keping terkunci dan menyatu dengan mozaik.";
  if (placedCount === JIGSAW_PIECE_COUNT) completeMemoryPuzzle();
}

function showJigsawHint() {
  if (!memoryPuzzleStarted || memoryPuzzleCompleted) return;
  const piece = jigsawPieces.find((item) => !item.placed);
  if (!piece) return;
  jigsawHintCell = piece.cell;
  jigsawPieces.forEach((item) => item.element.classList.toggle("is-hinted", item.cell === jigsawHintCell));
  $("#jigsawBoardSlots").querySelectorAll("span").forEach((slot, index) => {
    slot.classList.toggle("is-hinted", index === jigsawHintCell);
  });
  $("#memoryPuzzleMessage").textContent = "Keping dan siluet yang berkilau adalah pasangan yang cocok.";
}

function handleJigsawPointerDown(event) {
  const button = event.target.closest(".jigsaw-piece");
  if (!button || button.classList.contains("is-placed") || event.button !== 0) return;
  const piece = jigsawPieces.find((item) => item.element === button);
  if (!piece) return;
  event.preventDefault();
  const rect = button.getBoundingClientRect();
  jigsawDrag = {
    piece,
    pointerId: event.pointerId,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top
  };
  button.style.zIndex = "1000";
  button.classList.add("is-dragging");
  button.setPointerCapture(event.pointerId);
}

function handleJigsawPointerMove(event) {
  if (!jigsawDrag || event.pointerId !== jigsawDrag.pointerId) return;
  event.preventDefault();
  const workspaceRect = $("#jigsawWorkspace").getBoundingClientRect();
  setJigsawPiecePosition(
    jigsawDrag.piece,
    event.clientX - workspaceRect.left - jigsawDrag.offsetX,
    event.clientY - workspaceRect.top - jigsawDrag.offsetY
  );
}

function handleJigsawPointerUp(event) {
  if (!jigsawDrag || event.pointerId !== jigsawDrag.pointerId) return;
  const workspaceRect = $("#jigsawWorkspace").getBoundingClientRect();
  const piece = jigsawDrag.piece;
  setJigsawPiecePosition(
    piece,
    event.clientX - workspaceRect.left - jigsawDrag.offsetX,
    event.clientY - workspaceRect.top - jigsawDrag.offsetY
  );
  jigsawDrag = null;
  piece.element.classList.remove("is-dragging");
  piece.element.style.zIndex = String(10 + piece.cell);

  const metrics = getJigsawMetrics();
  const row = Math.floor(piece.cell / JIGSAW_GRID_SIZE);
  const column = piece.cell % JIGSAW_GRID_SIZE;
  const targetX = metrics.boardX + column * metrics.tileSize;
  const targetY = metrics.boardY + row * metrics.tileSize;
  if (Math.abs(piece.left - targetX) <= 28 && Math.abs(piece.top - targetY) <= 28) {
    placeJigsawPiece(piece);
  } else {
    $("#memoryPuzzleMessage").textContent = "Dekatkan keping ke siluetnya, lalu lepaskan untuk memasang.";
  }
  if (jigsawResizeTimerId !== null) window.clearTimeout(jigsawResizeTimerId);
  jigsawResizeTimerId = window.setTimeout(reflowJigsawPuzzle, 100);
}

function handleJigsawPointerCancel(event) {
  if (!jigsawDrag || event.pointerId !== jigsawDrag.pointerId) return;
  jigsawDrag.piece.element.classList.remove("is-dragging");
  jigsawDrag.piece.element.style.zIndex = String(10 + jigsawDrag.piece.cell);
  jigsawDrag = null;
}

function reflowJigsawPuzzle() {
  if (!memoryPuzzleStarted || !jigsawPieces.length || jigsawDrag) return;
  const nextMetrics = getJigsawMetrics();
  if (!nextMetrics.boardSize || !nextMetrics.trayWidth || !nextMetrics.trayHeight) return;
  const previousMetrics = jigsawMetrics;
  jigsawMetrics = nextMetrics;
  drawBoardSilhouette(nextMetrics);

  jigsawPieces.forEach((piece) => {
    if (piece.placed) {
      const row = Math.floor(piece.cell / JIGSAW_GRID_SIZE);
      const column = piece.cell % JIGSAW_GRID_SIZE;
      setJigsawPiecePosition(
        piece,
        nextMetrics.boardX + column * nextMetrics.tileSize,
        nextMetrics.boardY + row * nextMetrics.tileSize
      );
    } else if (previousMetrics) {
      const normalizedX = (piece.left - previousMetrics.trayX) / previousMetrics.trayWidth;
      const normalizedY = (piece.top - previousMetrics.trayY) / previousMetrics.trayHeight;
      setJigsawPiecePosition(
        piece,
        nextMetrics.trayX + normalizedX * nextMetrics.trayWidth,
        nextMetrics.trayY + normalizedY * nextMetrics.trayHeight
      );
    }
    drawJigsawPiece(piece, nextMetrics);
  });
}

async function openMemoryPuzzle() {
  if (!memoryPuzzleUnlocked) return;
  const dialog = $("#memoryPuzzleDialog");
  if (!dialog.open) dialog.showModal();
  if (memoryPuzzleStarted || jigsawLoading) {
    window.requestAnimationFrame(reflowJigsawPuzzle);
    return;
  }

  jigsawLoading = true;
  $("#memoryPuzzleShuffle").disabled = true;
  $("#memoryPuzzleHint").disabled = true;
  $("#memoryPuzzleMessage").textContent = "Menyiapkan foto dan kepingan puzzle...";
  try {
    if (jigsawImages.length !== CONFIG.gallery.length) {
      jigsawImages = await Promise.all(CONFIG.gallery.map((photo) => loadPuzzleImage(photo.image)));
    }
    if (!dialog.open) return;
    await new Promise((resolve) => window.requestAnimationFrame(resolve));
    drawJigsawMaster();
    const metrics = getJigsawMetrics();
    if (!metrics.boardSize || !metrics.trayWidth || !metrics.trayHeight) {
      throw new Error("Area papan puzzle belum memiliki ukuran yang dapat digunakan.");
    }
    jigsawMetrics = metrics;
    drawBoardSilhouette(metrics);
    createJigsawPieces(metrics);
    memoryPuzzleStarted = true;
    shuffleMemoryPuzzle();
  } catch (error) {
    console.error("Puzzle kenangan tidak dapat disiapkan.", error);
    $("#memoryPuzzleMessage").textContent = "Foto puzzle tidak dapat dimuat. Pastikan semua file foto galeri tersedia.";
  } finally {
    jigsawLoading = false;
    $("#memoryPuzzleShuffle").disabled = !memoryPuzzleStarted;
    $("#memoryPuzzleHint").disabled = !memoryPuzzleStarted || memoryPuzzleCompleted;
  }
}

$("#heroPuzzleButton").addEventListener("click", openMemoryPuzzle);
$("#finalPuzzleButton").addEventListener("click", openMemoryPuzzle);
$("#memoryPuzzleClose").addEventListener("click", () => $("#memoryPuzzleDialog").close());
$("#memoryPuzzleShuffle").addEventListener("click", shuffleMemoryPuzzle);
$("#memoryPuzzleHint").addEventListener("click", showJigsawHint);
$("#jigsawWorkspace").addEventListener("pointerdown", handleJigsawPointerDown);
$("#jigsawWorkspace").addEventListener("pointermove", handleJigsawPointerMove);
$("#jigsawWorkspace").addEventListener("pointerup", handleJigsawPointerUp);
$("#jigsawWorkspace").addEventListener("pointercancel", handleJigsawPointerCancel);
$("#jigsawWorkspace").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const button = event.target.closest(".jigsaw-piece");
  if (!button || button.classList.contains("is-placed")) return;
  event.preventDefault();
  const piece = jigsawPieces.find((item) => item.element === button);
  if (piece) placeJigsawPiece(piece);
});
window.addEventListener("resize", () => {
  if (!$("#memoryPuzzleDialog").open || !memoryPuzzleStarted) return;
  if (jigsawResizeTimerId !== null) window.clearTimeout(jigsawResizeTimerId);
  jigsawResizeTimerId = window.setTimeout(reflowJigsawPuzzle, 120);
});

function showSection(id) {
  visitedSections.add(id);
  updatePuzzleChapterProgress();
  if (id === "surprise") unlockMemoryPuzzle();
  document.querySelectorAll(".section-view").forEach((section) => {
    const active = section.dataset.section === id;
    section.hidden = !active;
    section.classList.toggle("active", active);
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    const active = button.dataset.go === id;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (id === "letter") startLetterTyping(true);
  if (id === "gallery") {
    window.requestAnimationFrame(() => {
      updateGalleryHighlight();
      startGalleryAutoRotate();
    });
  } else {
    stopGalleryAutoRotate();
  }
  if (id === "vouchers") window.requestAnimationFrame(initializeScratchCards);
  const activeNav = document.querySelector(".nav-item.active");
  if (activeNav) activeNav.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const navigation = event.target.closest("[data-go]");
  if (navigation) {
    event.preventDefault();
    showSection(navigation.dataset.go);
  }
});

$("#spotsGrid").addEventListener("click", (event) => {
  const chip = event.target.closest("[data-spot-index]");
  if (!chip) return;
  activeSpotIndex = Number(chip.dataset.spotIndex);
  renderSpots();
});

$("#openWhenGrid").addEventListener("click", (event) => {
  const card = event.target.closest("[data-open-when]");
  if (!card) return;
  const item = CONFIG.openWhen.find((entry) => entry.id === card.dataset.openWhen);
  if (!item) return;
  openedEnvelopes.add(item.id);
  try {
    localStorage.setItem(OPENED_ENVELOPES_KEY, JSON.stringify([...openedEnvelopes]));
  } catch {
    // ignore storage errors
  }
  renderOpenWhen();
  $("#envelopeModalLabel").textContent = item.label;
  $("#envelopeModalTitle").textContent = item.title;
  $("#envelopeModalBody").textContent = item.body;
  $("#envelopeModal").showModal();
});
$("#envelopeModalClose").addEventListener("click", () => $("#envelopeModal").close());
$("#envelopeModal").addEventListener("click", (event) => {
  if (event.target === $("#envelopeModal")) $("#envelopeModal").close();
});

$("#memoryJarBtn").addEventListener("click", drawMemoryReason);
$("#jarDrawBtn").addEventListener("click", drawMemoryReason);

$("#bucketList").addEventListener("change", (event) => {
  const row = event.target.closest("[data-bucket-index]");
  if (!row) return;
  const idx = Number(row.dataset.bucketIndex);
  if (!bucketItems[idx]) return;
  bucketItems[idx].done = event.target.checked;
  saveBucketItems();
  renderBucketList();
});

$("#bucketList").addEventListener("click", (event) => {
  const removeBtn = event.target.closest(".bucket-remove");
  if (!removeBtn) return;
  const row = removeBtn.closest("[data-bucket-index]");
  if (!row) return;
  bucketItems.splice(Number(row.dataset.bucketIndex), 1);
  saveBucketItems();
  renderBucketList();
});

$("#bucketForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = $("#bucketInput").value.trim();
  if (!text) {
    showToast("Tulis dulu rencana atau impiannya ya ♡");
    return;
  }
  bucketItems.push({ id: `c-${Date.now()}`, text, done: false, custom: true });
  $("#bucketInput").value = "";
  saveBucketItems();
  renderBucketList();
  showToast("Impian baru ditambahkan ke Bucket List kita ✦");
});

$("#sendBucketWhatsapp").addEventListener("click", () => {
  const lines = bucketItems.map((item) => `${item.done ? "✅" : "🤍"} ${item.text}`).join("\n");
  const message = `Halo Pajoy, ini Bucket List kita berdua:\n\n${lines}`;
  window.open(`https://wa.me/6285179891568?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

function startLetterTyping(animate) {
  window.clearInterval(letterTimer);
  const target = $("#letterBody");
  const finishBtn = $("#finishLetter");
  const text = CONFIG.letter.replace(/\\n/g, "\n");
  target.textContent = "";
  if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = text;
    finishBtn.hidden = true;
    return;
  }
  finishBtn.hidden = false;
  let index = 0;
  letterTimer = window.setInterval(() => {
    target.textContent += text[index];
    index += 1;
    if (index >= text.length) {
      window.clearInterval(letterTimer);
      finishBtn.hidden = true;
    }
  }, 22);
}
$("#replayLetter").addEventListener("click", () => startLetterTyping(true));
$("#finishLetter").addEventListener("click", () => startLetterTyping(false));

function setGalleryIndex(next) {
  const cards = [...document.querySelectorAll(".polaroid")];
  if (!cards.length) return;
  galleryIndex = (next + cards.length) % cards.length;
  updateGalleryHighlight();
}

function updateGalleryHighlight() {
  const cards = [...document.querySelectorAll(".polaroid")];
  if (!cards.length) return;
  const track = $("#galleryTrack");
  const radius = Math.min(track.clientWidth * 0.55, 360);
  const angleStep = track.clientWidth <= 560 ? 34 : 27;
  cards.forEach((card, index) => {
    let distance = index - galleryIndex;
    if (distance > cards.length / 2) distance -= cards.length;
    if (distance < -cards.length / 2) distance += cards.length;
    const absoluteDistance = Math.abs(distance);
    const angle = distance * angleStep * Math.PI / 180;
    const hidden = absoluteDistance > 2;
    card.style.setProperty("--orbit-x", `${Math.sin(angle) * radius}px`);
    card.style.setProperty("--orbit-z", `${(Math.cos(angle) - 1) * radius * 0.9 - absoluteDistance * 8}px`);
    card.style.setProperty("--orbit-yaw", `${-distance * 28}deg`);
    card.style.setProperty("--orbit-roll", `${-distance * 2.2}deg`);
    card.style.setProperty("--orbit-scale", String(Math.max(0.68, 1 - absoluteDistance * 0.14)));
    card.style.setProperty("--orbit-opacity", absoluteDistance === 0 ? "1" : absoluteDistance === 1 ? "0.88" : "0.58");
    card.style.setProperty("--float-delay", `${index * -0.55}s`);
    card.style.zIndex = String(10 - absoluteDistance);
    card.style.visibility = hidden ? "hidden" : "visible";
    card.style.pointerEvents = hidden ? "none" : "auto";
    card.tabIndex = hidden ? -1 : 0;
    card.setAttribute("aria-hidden", String(hidden));
    card.setAttribute("aria-label", distance === 0 ? "Buka foto" : "Tampilkan foto ini di tengah");
    card.classList.toggle("is-active", distance === 0);
  });
  $("#galleryCounter").textContent = `${galleryIndex + 1} / ${cards.length}`;
}

function stopGalleryAutoRotate() {
  if (galleryAutoRotateTimerId !== null) {
    window.clearInterval(galleryAutoRotateTimerId);
    galleryAutoRotateTimerId = null;
  }
}

function startGalleryAutoRotate() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (galleryAutoRotateTimerId !== null || reducedMotion || galleryIsHovered || galleryHasFocus ||
      galleryTouchResumeTimerId !== null || !$("#gallery").classList.contains("active") || $("#lightbox").open) return;
  galleryAutoRotateTimerId = window.setInterval(() => setGalleryIndex(galleryIndex + 1), 2800);
}

function resumeGalleryAutoRotateAfterTouch() {
  window.clearTimeout(galleryTouchResumeTimerId);
  galleryTouchResumeTimerId = window.setTimeout(() => {
    galleryTouchResumeTimerId = null;
    startGalleryAutoRotate();
  }, 1800);
}

const galleryTrack = $("#galleryTrack");
galleryTrack.addEventListener("pointerenter", (event) => {
  if (event.pointerType !== "mouse") return;
  galleryIsHovered = true;
  stopGalleryAutoRotate();
});
galleryTrack.addEventListener("pointerleave", (event) => {
  if (event.pointerType !== "mouse") return;
  galleryIsHovered = false;
  if (!galleryPointerStart) startGalleryAutoRotate();
});
galleryTrack.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  stopGalleryAutoRotate();
  window.clearTimeout(galleryTouchResumeTimerId);
  galleryTouchResumeTimerId = null;
  galleryPointerStart = { x: event.clientX, y: event.clientY, pointerType: event.pointerType };
});
galleryTrack.addEventListener("pointerup", (event) => {
  if (!galleryPointerStart) return;
  const deltaX = event.clientX - galleryPointerStart.x;
  const deltaY = event.clientY - galleryPointerStart.y;
  const pointerType = galleryPointerStart.pointerType;
  galleryPointerStart = null;
  if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
    gallerySwipeOccurred = true;
    setGalleryIndex(galleryIndex + (deltaX < 0 ? 1 : -1));
    window.setTimeout(() => { gallerySwipeOccurred = false; }, 500);
  }
  if (pointerType === "touch") resumeGalleryAutoRotateAfterTouch();
  else if (!galleryIsHovered) startGalleryAutoRotate();
});
galleryTrack.addEventListener("pointercancel", () => {
  const wasTouch = galleryPointerStart && galleryPointerStart.pointerType === "touch";
  galleryPointerStart = null;
  if (wasTouch) resumeGalleryAutoRotateAfterTouch();
  else if (!galleryIsHovered) startGalleryAutoRotate();
});
galleryTrack.addEventListener("focusin", () => {
  if (galleryPointerStart) return;
  galleryHasFocus = true;
  stopGalleryAutoRotate();
});
galleryTrack.addEventListener("focusout", (event) => {
  if (galleryTrack.contains(event.relatedTarget)) return;
  galleryHasFocus = false;
  startGalleryAutoRotate();
});
window.addEventListener("resize", () => window.requestAnimationFrame(updateGalleryHighlight));

function showLightbox(index) {
  const item = CONFIG.gallery[index];
  if (!item) return;
  galleryIndex = index;
  $("#lightboxImage").src = item.image;
  $("#lightboxStory").textContent = item.detail;
  stopGalleryAutoRotate();
  if (!$("#lightbox").open) $("#lightbox").showModal();
  updateGalleryHighlight();
}

$("#galleryTrack").addEventListener("click", (event) => {
  const card = event.target.closest(".polaroid");
  if (!card) return;
  if (gallerySwipeOccurred) {
    event.preventDefault();
    gallerySwipeOccurred = false;
    return;
  }
  const index = Number(card.dataset.index);
  if (index === galleryIndex) showLightbox(index);
  else setGalleryIndex(index);
});
$("#lightboxClose").addEventListener("click", () => $("#lightbox").close());
$("#lightboxPrev").addEventListener("click", () => showLightbox((galleryIndex + CONFIG.gallery.length - 1) % CONFIG.gallery.length));
$("#lightboxNext").addEventListener("click", () => showLightbox((galleryIndex + 1) % CONFIG.gallery.length));
$("#lightbox").addEventListener("close", startGalleryAutoRotate);
$("#lightbox").addEventListener("click", (event) => {
  if (event.target === $("#lightbox")) $("#lightbox").close();
});

let toastTimerId;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimerId);
  toastTimerId = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

$("#voucherGrid").addEventListener("click", (event) => {
  const claimButton = event.target.closest(".voucher-claim");
  if (!claimButton || claimButton.disabled) return;
  const voucherCard = claimButton.closest(".voucher");
  const voucherIndex = [...$("#voucherGrid").querySelectorAll(".voucher")].indexOf(voucherCard);
  const voucher = CONFIG.vouchers[voucherIndex];
  if (!voucher) return;

  const redeemed = !redeemedVouchers.has(voucher.title);
  if (redeemed) redeemedVouchers.add(voucher.title);
  else redeemedVouchers.delete(voucher.title);
  try {
    localStorage.setItem(VOUCHER_STORAGE_KEY, JSON.stringify([...redeemedVouchers]));
  } catch (error) {
    console.error("Status voucher tidak dapat disimpan:", error);
  }
  syncVoucherButtons();

  if (redeemed) {
    const message = `Halo Pajoy, aku mau tukar voucher: ${voucher.title} (${voucher.detail}) hari ini!`;
    const whatsappUrl = `https://wa.me/6285179891568?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }
  showToast(redeemed ? "Kupon berhasil ditukar! Jangan lupa tagih, ya ♡" : "Kupon dikembalikan ke dompet cinta ♡");
});

$("#musicButton").addEventListener("click", async () => {
  const audio = $("#backgroundMusic");
  if (!CONFIG.musicSrc) {
    showToast("Tambahkan file musikmu di pengaturan script.js ♫");
    return;
  }
  try {
    if (audio.paused) await audio.play();
    else audio.pause();
    updateMusicButtonState(!audio.paused);
  } catch (error) {
    showToast("Musik tidak dapat diputar. Periksa file audio di script.js.");
    console.error("Gagal memutar musik:", error);
  }
});

$("#surpriseButton").addEventListener("click", () => {
  $("#finalMessage").hidden = false;
  $("#surpriseButton").hidden = true;
  startConfetti();
});

$("#downloadPromise").addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const bgGrad = ctx.createLinearGradient(0, 0, 1080, 640);
  bgGrad.addColorStop(0, "#1c130e");
  bgGrad.addColorStop(0.55, "#100b08");
  bgGrad.addColorStop(1, "#1e1312");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 640);

  ctx.strokeStyle = "rgba(230, 177, 106, 0.72)";
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, 1008, 568);
  ctx.strokeStyle = "rgba(230, 177, 106, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(52, 52, 976, 536);

  ctx.fillStyle = "#e6b16a";
  ctx.font = "700 18px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("OFFICIAL ANNIVERSARY PASS", 88, 104);
  ctx.textAlign = "right";
  ctx.fillText("№ 004-DEC", 992, 104);

  ctx.textAlign = "center";
  ctx.fillStyle = "#eb8f95";
  ctx.font = "34px serif";
  ctx.fillText("♥", 540, 165);

  ctx.fillStyle = "#f7efe5";
  ctx.font = "600 58px Georgia, serif";
  ctx.fillText("Pajoy & Bubub", 540, 245);

  ctx.fillStyle = "#f5cd91";
  ctx.font = "italic 28px Georgia, serif";
  ctx.fillText("“Sampai kita tua, sampai jadi debu.”", 540, 305);

  ctx.strokeStyle = "rgba(240, 213, 174, 0.2)";
  ctx.beginPath();
  ctx.moveTo(120, 365);
  ctx.lineTo(960, 365);
  ctx.moveTo(120, 495);
  ctx.lineTo(960, 495);
  ctx.stroke();

  const days = $("#promiseDays").textContent || "0";
  const cols = [
    { label: "SEJAK", val: "1 Des 2023", x: 260 },
    { label: "HARI BERSAMA", val: `${days} Hari`, x: 540 },
    { label: "STATUS", val: "Selamanya ♡", x: 820 }
  ];
  cols.forEach((col) => {
    ctx.fillStyle = "#9c8d7e";
    ctx.font = "700 15px sans-serif";
    ctx.fillText(col.label, col.x, 412);
    ctx.fillStyle = "#f7efe5";
    ctx.font = "500 30px Georgia, serif";
    ctx.fillText(col.val, col.x, 456);
  });

  ctx.fillStyle = "#c2b4a5";
  ctx.font = "italic 19px Georgia, serif";
  ctx.fillText("our little universe · Banda Neira — Sampai Jadi Debu", 540, 554);

  const link = document.createElement("a");
  link.download = "kartu-janji-pajoy-bubub.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("Kartu Janji berhasil disimpan ♡");
});

const TIME_CAPSULE_STORAGE_KEY = "timeCapsuleMessages";

function loadTimeCapsuleHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(TIME_CAPSULE_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((entry) => entry && typeof entry.message === "string" && typeof entry.createdAt === "string") : [];
  } catch {
    return [];
  }
}

const timeCapsuleHistory = loadTimeCapsuleHistory();

function renderTimeCapsuleHistory() {
  const container = $("#timeCapsuleHistory");
  container.replaceChildren();
  timeCapsuleHistory.slice().reverse().forEach((entry) => {
    const item = document.createElement("article");
    item.className = "time-capsule-entry";
    const time = document.createElement("time");
    time.dateTime = entry.createdAt;
    time.textContent = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(entry.createdAt));
    const message = document.createElement("p");
    message.textContent = entry.message;
    item.append(time, message);
    container.append(item);
  });
}

$("#sendTimeCapsule").addEventListener("click", () => {
  const message = $("#timeCapsuleMessage").value.trim();
  if (!message) {
    showToast("Tulis pesanmu dulu sebelum dikirim ♡");
    return;
  }
  timeCapsuleHistory.push({ message, createdAt: new Date().toISOString() });
  try {
    localStorage.setItem(TIME_CAPSULE_STORAGE_KEY, JSON.stringify(timeCapsuleHistory));
  } catch (error) {
    console.error("Riwayat pesan tidak dapat disimpan:", error);
  }
  renderTimeCapsuleHistory();
  const whatsappUrl = `https://wa.me/6285179891568?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
renderTimeCapsuleHistory();

function updateCounter() {
  const elapsed = Math.max(0, Date.now() - new Date(CONFIG.anniversaryDate).getTime());
  const totalSeconds = Math.floor(elapsed / 1000);
  const days = Math.floor(totalSeconds / 86400).toLocaleString("id-ID");
  $("#daysCount").textContent = days;
  $("#promiseDays").textContent = days;
  $("#hoursCount").textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
  $("#minutesCount").textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  $("#secondsCount").textContent = String(totalSeconds % 60).padStart(2, "0");
}

function initGoldenDust() {
  const canvas = $("#dustCanvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const particleCount = 46;
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random(),
    y: Math.random(),
    radius: 0.7 + Math.random() * 1.9,
    speedY: 0.00018 + Math.random() * 0.00038,
    driftX: (Math.random() - 0.5) * 0.00022,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.2 + Math.random() * 0.55,
    warm: Math.random() > 0.25
  }));

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function draw(now) {
    ctx.clearRect(0, 0, width, height);
    const t = now * 0.001;
    particles.forEach((p) => {
      p.y -= p.speedY;
      p.x += p.driftX + Math.sin(t + p.phase) * 0.00012;
      if (p.y < -0.04) {
        p.y = 1.04;
        p.x = Math.random();
      }
      if (p.x < -0.04) p.x = 1.04;
      if (p.x > 1.04) p.x = -0.04;

      const twinkle = 0.6 + 0.4 * Math.sin(t * 1.4 + p.phase);
      const px = p.x * width;
      const py = p.y * height;
      ctx.beginPath();
      ctx.arc(px, py, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.warm
        ? `rgba(245, 205, 145, ${(p.alpha * twinkle).toFixed(3)})`
        : `rgba(217, 120, 126, ${(p.alpha * twinkle).toFixed(3)})`;
      ctx.fill();
    });
    window.requestAnimationFrame(draw);
  }
  window.requestAnimationFrame(draw);
}

renderContent();
syncVoucherButtons();
updateCounter();
window.setInterval(updateCounter, 1000);
initGoldenDust();
