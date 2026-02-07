const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (wisata[id]) {
  document.getElementById("nama").innerText = wisata[id].nama;
  document.getElementById("tiket").innerText = wisata[id].tiket;
  document.getElementById("lokasi").innerText = wisata[id].lokasi;
  document.getElementById("gambar").src = wisata[id].gambar;
} else {
  document.body.innerHTML = "<h2>Data wisata tidak ditemukan</h2>";
}