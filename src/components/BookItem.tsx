import type { Book } from "../types/book";

interface BookItemProps {
  book: Book;
  onSelect: (book: Book) => void;
  onToggle: (id: string) => void;
}

export default function BookItem({ book, onSelect, onToggle }: BookItemProps) {
  return (
    <div className={`book-item ${book.available ? "available" : "borrowed"}`}>
      <div className="book-item-info" onClick={() => onSelect(book)}>
        <p>{book.title}</p>
        <p>{book.author}</p>
        <span className={`badge ${book.available ? "available" : "borrowed"}`}>
          {book.available ? "Disponible" : "Emprunté"}
        </span>
      </div>
      <button className="toggle-btn" onClick={() => onToggle(book.id)}>
        {book.available ? "Emprunter" : "Retourner"}
      </button>
    </div>
  );
}