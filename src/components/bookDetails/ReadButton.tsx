"use client";

import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import { useContext } from "react";
import { toast } from "react-toastify";

const ReadButton = ({ book }: { book: IBook }) => {
  const booksContext  = useContext(BooksContext);

   // Guard clause to satisfy TypeScript's null check
  if (!booksContext) {
    throw new Error("Page must be used within a BooksProvider");
  }

  const { readBooks, setReadBooks } = booksContext;

  const handleAddToRead = () => {
    if (readBooks.some((item: IBook) => item.bookId === book.bookId)) {
      toast.error(`${book.bookName} is already Added in read books`);
    } else {
      setReadBooks([...readBooks, book]);
      toast.success(`${book.bookName} Added successfully in read books`);
    }
  };

  return (
    <button
      className="btn btn-outline border-gray-300 text-[#131313] hover:bg-gray-100 hover:border-gray-400 px-7 rounded-lg font-semibold text-base"
      onClick={() => handleAddToRead()}
    >
      Add to Read
    </button>
  );
};
export default ReadButton;
