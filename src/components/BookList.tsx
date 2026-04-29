import type { Book } from "../types/book";
import BookItem from "./BookItem";

interface BookListProps {
  books: Book[];
  onSelect: (book: Book) => void;
  onToggle: (id: string) => void;
}

export default function BookList({ books, onSelect, onToggle }: BookListProps) {
  return (
    <div>
      {books.map((book) => (
        <BookItem key={book.id} book={book} onSelect={onSelect} onToggle={onToggle} />
      ))}
    </div>
  );
}