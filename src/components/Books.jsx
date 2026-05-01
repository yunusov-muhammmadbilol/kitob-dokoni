import { useState } from "react";
import "./books.css";

function Books() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  const books = [
    {
      id: 1,
      name: "Qonli Yorgaklar",
      price: 159000,
      image: "/qonli yorgaklar.jpg",
      category: "badiiy",
      author: "Noma'lum",
      year: 2022,
      pages: 320,
      desc: "Hayotiy dramatik voqealar."
    },
    {
      id: 2,
      name: "Kambagallar",
      price: 99000,
      image: "/kambagallar.jpg",
      category: "badiiy",
      author: "Jahon adabiyoti",
      year: 2019,
      pages: 250,
      desc: "Kambag‘allik haqida hikoya."
    },
    {
      id: 3,
      name: "Seni Sevaman Dema",
      price: 129000,
      image: "/sev.jpg",
      category: "romantika",
      author: "Anonim",
      year: 2021,
      pages: 280,
      desc: "Sevgi hikoyasi."
    },
    {
      id: 4,
      name: "Qozichoqlar Sukunati",
      price: 79000,
      image: "/qozichoqlar.jpg",
      category: "psixologiya",
      author: "Psixolog",
      year: 2020,
      pages: 200,
      desc: "Psixologik tahlil."
    },
    {
      id: 5,
      name: "UFQ",
      price: 99000,
      image: "/ufq.jpg",
      category: "badiiy",
      author: "O‘zbek adabiyoti",
      year: 2018,
      pages: 310,
      desc: "Adabiy asar."
    },
    {
      id: 6,
      name: "Tasir Psixologiyasi",
      price: 199000,
      image: "/tasir.jpg",
      category: "psixologiya",
      author: "D. Carnegie",
      year: 2017,
      pages: 400,
      desc: "Inson psixologiyasi."
    },
    {
      id: 7,
      name: "Kutubxonadagi Murda",
      price: 89000,
      image: "/murda.jpg",
      category: "badiiy",
      author: "Detektiv yozuvchi",
      year: 2020,
      pages: 260,
      desc: "Detektiv hikoya."
    },
    {
      id: 8,
      name: "Til Ofatlari",
      price: 99000,
      image: "/til ofatlari.jpg",
      category: "diniy",
      author: "Imomlar",
      year: 2016,
      pages: 150,
      desc: "Til va axloq."
    },
    {
      id: 9,
      name: "Umar",
      price: 69000,
      image: "/umar.jpg",
      category: "diniy",
      author: "Islom tarixchilari",
      year: 2015,
      pages: 180,
      desc: "Umar hayoti."
    },
    {
      id: 10,
      name: "Ali",
      price: 199000,
      image: "/ali.jpg",
      category: "diniy",
      author: "Islom tarixi",
      year: 2014,
      pages: 220,
      desc: "Hazrat Ali hayoti."
    },
    {
      id: 11,
      name: "Fikrlash",
      price: 169000,
      image: "/fikrlash.jpg",
      category: "psixologiya",
      author: "Napoleon Hill",
      year: 2010,
      pages: 300,
      desc: "Fikrni rivojlantirish."
    },
    {
      id: 12,
      name: "Barchasi Senga Atalgan",
      price: 129000,
      image: "/barchasi.jpg",
      category: "romantika",
      author: "Sevgi yozuvchisi",
      year: 2023,
      pages: 270,
      desc: "Sevgi hikoyasi."
    }
  ];

  const filteredBooks = books.filter((book) =>
    book.name.toLowerCase().includes(search.toLowerCase()) &&
    (selectedCategory ? book.category === selectedCategory : true)
  );

  const handleOrder = (book) => {
    const old = JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      name: book.name,
      price: book.price,
      image: book.image,
      date: new Date().toLocaleDateString(),
    };

    localStorage.setItem("orders", JSON.stringify([...old, newOrder]));

    alert("Buyurtma qabul qilindi ✔");
  };

  return (
    <div className="books-container">

      <h1>📚 Kutubxona</h1>

      <input
        placeholder="Kitob qidirish..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="categories">
        <button onClick={() => setSelectedCategory("")}>Barchasi</button>
        <button onClick={() => setSelectedCategory("badiiy")}>Badiiy</button>
        <button onClick={() => setSelectedCategory("psixologiya")}>Psixologiya</button>
        <button onClick={() => setSelectedCategory("romantika")}>Romantika</button>
        <button onClick={() => setSelectedCategory("diniy")}>Diniy</button>
      </div>

      <div className="books">
        {filteredBooks.map((book) => (
          <div className="card" key={book.id}>
            <img src={book.image} onClick={() => setSelectedBook(book)} />

            <div className="card-body">
              <h3>{book.name}</h3>
              <p>{book.price.toLocaleString()} so'm</p>
              <button onClick={() => handleOrder(book)}>
                Buyurtma berish
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedBook && (
        <div className="modal" onClick={() => setSelectedBook(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>

            <img src={selectedBook.image} />

            <h2>{selectedBook.name}</h2>

            <p><b>Muallif:</b> {selectedBook.author}</p>
            <p><b>Yil:</b> {selectedBook.year}</p>
            <p><b>Sahifa:</b> {selectedBook.pages}</p>

            <p className="desc">{selectedBook.desc}</p>

            <h3>{selectedBook.price.toLocaleString()} so'm</h3>

          </div>
        </div>
      )}

    </div>
  );
}

export default Books;