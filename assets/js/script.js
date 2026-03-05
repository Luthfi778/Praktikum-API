const mhsForm = document.getElementById("mhsForm");
const tabelBody = document.getElementById("tabelBody");

async function loadData() {
  const res = await fetch("api/read.php");
  const data = await res.json();

  tabelBody.innerHTML = "";
  data.forEach((mhs) => {
    tabelBody.innerHTML += `
        <tr>
            <td>${mhs.npm}</td>
            <td>${mhs.nama}</td>
            <td>${mhs.jurusan}</td>
            <td>
                <button class="btn btn-edit" onclick="editData(${mhs.id}, '${mhs.npm}', '${mhs.nama}', '${mhs.jurusan}')">Edit</button>
                <button class="btn btn-delete" onclick="hapusData(${mhs.id})">Hapus</button>
            </td>
        </tr>
    `;
  });
}

mhsForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("mhsId").value;
  const payload = {
    npm: document.getElementById("npm").value,
    nama: document.getElementById("nama").value,
    jurusan: document.getElementById("jurusan").value,
  };

  let url = "api/create.php";
  let method = "POST";

  if (id) {
    payload.id = id;
    url = "api/update.php";
    method = "PUT";
  }

  const res = await fetch(url, {
    method: method,
    body: JSON.stringify(payload),
  });

  const result = await res.json();
  alert(result.message);

  mhsForm.reset();
  document.getElementById("mhsId").value = "";
  document.getElementById("btnSubmit").innerText = "Tambah Data";
  document.getElementById("btnSubmit").classList.replace("btn-edit", "btn-add");

  loadData();
});

async function hapusData(id) {
  if (confirm("Yakin ingin menghapus data?")) {
    await fetch("api/delete.php", {
      method: "DELETE",
      body: JSON.stringify({ id: id }),
    });
    loadData();
  }
}

async function editData(id, npm, nama, jurusan) {
  document.getElementById("mhsId").value = id;
  document.getElementById("npm").value = npm;
  document.getElementById("nama").value = nama;
  document.getElementById("jurusan").value = jurusan;

  document.getElementById("btnSubmit").innerText = "Perbarui Data";
  document.getElementById("btnSubmit").classList.replace("btn-add", "btn-edit");
}

loadData();
