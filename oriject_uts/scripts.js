document.getElementById("format-nama").addEventListener("submit", function (e) {
  e.preventDefault();

  let nama = document.getElementById("Nama").value;
  let nim = document.getElementById("Umur").value;
  let hobi = document.getElementById("Hobi").value;

  if (nama === "" || nim === "" || hobi === "") {
    alert("Data tidak boleh kosong");
    return;
  }

  let table = document.getElementById("data_table");
  let row = table.insertRow();

  row.insertCell(0).innerText = nama;
  row.insertCell(1).innerText = nim;
  row.insertCell(2).innerText = hobi;

  document.getElementById("format-nama").reset();
});
