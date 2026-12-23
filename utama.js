{
const $ = s => document.querySelector(s);
const aman = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const tautan = k => `karya.html?p=${encodeURIComponent(k.id)}`;
const warna = k => `--l:${k.latar};--t:${k.tinta}`;
const gbr = (n, alt = "", malas = true) => `<img src="gambar/${n}.webp" alt="${aman(alt)}"${malas ? ' loading="lazy"' : ""}>`;

const sampul = (k, malas = true, s = k.sampul) => `<div class="sampul ${s.jenis}" style="${warna(k)}">${
  s.gambar.map(g => gbr(g, "", malas)).join("")}</div>`;

/* Nama besar: lebar huruf diukur supaya pas selebar layar,
   dan ilustrasinya berdiri tepat di atas huruf kecil. */
const pasNama = () => {
  const c = document.createElement("canvas").getContext("2d");
  document.querySelectorAll(".nama").forEach(n => {
    const keluarga = getComputedStyle(n).fontFamily;
    c.font = `800 1000px ${keluarga}`;
    const lebar = [...n.textContent.replace(/\s/g, "")].reduce((a, h) => a + c.measureText(h).width, 0) / 1000;
    const x = c.measureText("x"), kotak = c.measureText("d");
    const naik = kotak.fontBoundingBoxAscent / 1000, turun = kotak.fontBoundingBoxDescent / 1000;
    const ruang = n.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(n.parentElement).paddingLeft);
    const batas = n.classList.contains("ujung") ? Infinity : Math.max(innerHeight * .66, 120);
    const besar = Math.min(ruang / lebar, batas);
    n.style.fontSize = besar + "px";
    if (batas !== Infinity) n.parentElement.style.paddingTop = Math.max(besar * .5, 48) + "px";
    n.style.setProperty("--xh", x.actualBoundingBoxAscent / 1000);
    n.style.setProperty("--dasar", (.74 - (naik + turun)) / 2 + turun);
  });
};

/* ---------- halaman utama ---------- */
const utama = () => {
  $("#petak").innerHTML = KARYA.filter(k => k.utama).map(k => `
    <a class="ubin" href="${tautan(k)}">${sampul(k)}
      <div class="ket"><b>${aman(k.judul)}</b><span class="thn">${k.tahun}</span><span>${aman(k.jenis)}</span></div>
    </a>`).join("");

  const wadah = $("#semua");
  /* tahun lama dulu; tahun yang sama tetap mengikuti urutan di data.js */
  wadah.innerHTML = [...KARYA].sort((a, b) => a.tahun - b.tahun).map(k => `
    <a href="${tautan(k)}" data-id="${k.id}">${sampul(k)}
      <span class="thn">${k.tahun}</span><b>${aman(k.judul)}</b><span class="jns">${aman(k.jenis)}</span><span class="prn">${aman(k.peran)}</span>
    </a>`).join("");

  const intip = $("#intip");
  const tampilan = m => {
    wadah.className = m;
    $("#t-daftar").setAttribute("aria-pressed", m === "daftar");
    $("#t-grid").setAttribute("aria-pressed", m === "grid");
    intip.className = "";
  };
  $("#t-daftar").onclick = () => tampilan("daftar");
  $("#t-grid").onclick = () => tampilan("grid");

  if (matchMedia("(hover:hover) and (min-width:801px)").matches) {
    let kini = "";
    wadah.addEventListener("pointermove", e => {
      const a = e.target.closest("a");
      if (!a || wadah.className !== "daftar") return;
      if (kini !== a.dataset.id) {
        kini = a.dataset.id;
        intip.innerHTML = sampul(KARYA.find(k => k.id === kini), false);
      }
      const { offsetWidth: w, offsetHeight: h } = intip;
      const kiri = Math.min(e.clientX + 28, innerWidth - w - 16);
      const atas = Math.min(Math.max(e.clientY - h / 2, 16), innerHeight - h - 16);
      intip.style.transform = `translate(${kiri}px,${atas}px)`;
      intip.className = "ada";
    });
    wadah.addEventListener("pointerleave", () => { intip.className = ""; });
  }

  const jejak = a => a.map(([t, b, s]) => `<li><span>${aman(t)}</span><div><b>${aman(b)}</b><p>${aman(s)}</p></div></li>`).join("");
  $("#pengalaman").innerHTML = jejak(PROFIL.pengalaman);
  $("#pendidikan").innerHTML = jejak(PROFIL.pendidikan);
  $("#cv").href = PROFIL.cv;

  $("#tautan").innerHTML = `
    <li><a href="mailto:${aman(PROFIL.email)}">${aman(PROFIL.email)}</a></li>
    <li><a href="https://www.instagram.com/${encodeURIComponent(PROFIL.instagram)}/" target="_blank" rel="noopener">Instagram @${aman(PROFIL.instagram)}</a></li>`;

  pasNama();
  document.fonts?.ready.then(pasNama);
  document.fonts?.load('800 100px Gabarito').then(pasNama, () => {});
  addEventListener("resize", pasNama);
};

/* ---------- halaman satu karya ---------- */
const bagian = b => {
  const g = (b.gambar || []).map(([n, ket]) => `<figure>${gbr(n, ket)}<figcaption>${aman(ket)}</figcaption></figure>`).join("");
  const isi = b.tata === "video"
    ? `<div class="gbr"><video controls preload="none" playsinline poster="gambar/${b.poster}.webp" src="video/${b.video}.mp4" width="1920" height="1080" aria-label="Video ${aman(b.judul)}"></video></div>`
    : g ? `<div class="gbr ${b.tata}${b.sempit ? " sempit" : ""}${b.jendela ? " jdl" : ""}">${g}</div>` : "";
  return `<section class="bag"><header><h2>${aman(b.judul)}</h2>${b.teks ? `<p>${aman(b.teks)}</p>` : ""}</header>${
    b.poin ? `<ul class="poin">${b.poin.map(p => `<li>${aman(p)}</li>`).join("")}</ul>` : ""}${isi}</section>`;
};

const detail = () => {
  const i = Math.max(0, KARYA.findIndex(k => k.id === new URLSearchParams(location.search).get("p")));
  const k = KARYA[i], n = KARYA[(i + 1) % KARYA.length];
  document.title = `${k.judul} | ${PROFIL.nama}`;
  $('meta[name="description"]').content = k.ringkas;
  document.body.style.cssText = warna(k);
  $("#isi").innerHTML = `
    <div class="judul">
      <h1>${aman(k.judul)}</h1>
      <div class="baris">
        <p class="besar">${aman(k.ringkas)}</p>
        <dl class="fakta">${[["Jenis", k.jenis], ["Tahun", k.tahun], ["Peran", k.peran], ["Alat", k.alat]]
          .map(([a, b]) => `<div><dt>${a}</dt><dd>${aman(b)}</dd></div>`).join("")}</dl>
      </div>
    </div>
    ${k.pembuka === false ? "" : `<div class="hero">${sampul(k, false, k.pembuka || k.sampul)}</div>`}
    ${k.bagian.map(bagian).join("")}
    <div class="kaki"><p>${aman(k.catatan)}</p></div>
    <a class="lanjut" href="${tautan(n)}" style="--l2:${n.latar};--t2:${n.tinta}">Karya berikutnya<b>${aman(n.judul)}</b></a>`;
};

document.body.classList.contains("detail") ? detail() : utama();
}
