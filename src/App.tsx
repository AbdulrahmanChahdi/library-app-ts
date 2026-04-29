import { useState } from "react";
import type { Book, BookDictionary } from "./types/book";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";

export default function App() {
  const [books, setBooks] = useState<BookDictionary>({});
  const [filter, setFilter] = useState<string>("");
  const [selected, setSelected] = useState<Book | null>(null);

  function handleAdd(book: Book): void {
    setBooks((prev) => ({ ...prev, [book.id]: book }));
  }

  function handleToggle(id: string): void {
    setBooks((prev) => ({
      ...prev,
      [id]: { ...prev[id], available: !prev[id].available },
    }));
  }

  const filteredBooks: Book[] = Object.values(books).filter((book) =>
    book.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Bibliothèque</h1>
      <p className="app-subtitle">Gérez votre collection de livres</p>
      <div className="app-layout">
        <div>
          <div className="search">
            <input
              type="text"
              placeholder="Filtrer par titre..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
          <BookList books={filteredBooks} onSelect={setSelected} onToggle={handleToggle} />
        </div>
        <div>
          <BookForm onAdd={handleAdd} />
          {selected && (
            <div className="book-details">
              <h2>Détails</h2>
              <p>Titre <span>{selected.title}</span></p>
              <p>Auteur <span>{selected.author}</span></p>
              <p>Statut <span>{selected.available ? "✦ Disponible" : "✦ Emprunté"}</span></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}