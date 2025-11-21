// Data buku dalam array of objects
const books = [
    { judul: "Nikah Dimasa Sma", tersedia: true },
    { judul: "Cantik Adalah Luka", tersedia: true },
    { judul: "Cinta/Pergi", tersedia: true },
    { judul: "Pengintip Alam Ghaib", tersedia: true },
    { judul: "Bencana 2012", tersedia: true },
    { judul: "Wawancara Mulyono", tersedia: true },
    { judul: "Pahit Dalam Keramat", tersedia: true },
    { judul: "Kendali Soeharto", tersedia: true },
    { judul: "Dilan 1990", tersedia: true },
    { judul: "Dilan 1991", tersedia: true },
    { judul: "Ancika 1995", tersedia: true },
    { judul: "Mariposa", tersedia: true },
    { judul: "Milea: Suara Dari Dilan", tersedia: true },
    { judul: "Tanaman Obat Tradisional", tersedia: true },
    { judul: "Malioboro At Midnight", tersedia: true },
    { judul: "Dago Setelah Hujan", tersedia: true } 
];

// Daftar peminjaman
let borrowList = [];

// Fungsi menampilkan daftar buku
function displayBooks(filter = "") {
    const tableBody = document.querySelector("#bookTable tbody");
    tableBody.innerHTML = "";

    books
        .filter(book => book.judul.toLowerCase().includes(filter.toLowerCase()))
        .forEach((book, index) => {
            const row = document.createElement("tr");

            const titleCell = document.createElement("td");
            titleCell.textContent = book.judul;

            const availableCell = document.createElement("td");
            availableCell.textContent = book.tersedia ? "Ada" : "Stok Di Pinjam";

            const actionCell = document.createElement("td");
            const borrowButton = document.createElement("button");

            if (book.tersedia) {
                borrowButton.textContent = "Pinjam";
                borrowButton.addEventListener("click", () => borrowBook(index));
            } else {
                borrowButton.textContent = "Sedang Di Pinjam";
                borrowButton.disabled = true;
            }

            actionCell.appendChild(borrowButton);

            row.appendChild(titleCell);
            row.appendChild(availableCell);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        });
}

// Fungsi meminjam buku
function borrowBook(index) {
    if (books[index].tersedia) {
        books[index].tersedia = false;

        // Simpan ke daftar peminjaman
        borrowList.push({
            judul: books[index].judul,
            status: "Di Pinjam"
        });

        alert(`Anda Telah Meminjam Buku: ${books[index].judul}`);
    }

    displayBooks();
    displayBorrowedBooks();
}

// Tabel baru: hanya daftar judul buku
function displayOnlyBookList() {
    const tableBody = document.querySelector("#onlyBookTable tbody");
    tableBody.innerHTML = "";

    books.forEach(book => {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = book.judul;

        row.appendChild(titleCell);
        tableBody.appendChild(row);
    });
}


// Tabel daftar peminjaman
function displayBorrowedBooks() {
    const tableBody = document.querySelector("#borrowTable tbody");
    tableBody.innerHTML = "";

    borrowList.forEach(item => {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = item.judul;

        const statusCell = document.createElement("td");
        statusCell.textContent = item.status;

        row.appendChild(titleCell);
        row.appendChild(statusCell);

        tableBody.appendChild(row);
    });
}

// Pencarian buku realtime
document.getElementById("searchInput").addEventListener("keyup", function () {
    displayBooks(this.value);
});

// Tampilkan awal
displayBooks();
displayBorrowedBooks();
displayOnlyBookList();
