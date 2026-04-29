export interface Book {
  id: string;
  title: string;
  author: string;
  available: boolean;
}

export type BookDictionary = Record<string, Book>;

export function getAvailableBooks(books: Book[]): Book[] {
  return books.filter((book) => book.available);
}