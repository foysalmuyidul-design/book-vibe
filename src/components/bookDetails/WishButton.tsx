"use client";

import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import { useContext } from "react";
import { toast } from "react-toastify";

const WishButton = ({ book }: { book: IBook }) => {
  const booksContext  = useContext(BooksContext);

   // Guard clause to satisfy TypeScript's null check
  if (!booksContext) {
    throw new Error("Page must be used within a BooksProvider");
  }

  const { wishList , setWishList } = booksContext;

  const handleAddToWish = () => {
    if (wishList.some((item: IBook) => item.bookId === book.bookId)) {
      toast.error(`${book.bookName} is already Added in wish list.`);
    } else {
      setWishList([...wishList, book]);
      toast.success(`${book.bookName} Added successfully in wish list.`);
    }
  };

  return (
    <button
      className="btn btn-outline border-gray-300 text-[#131313] hover:bg-gray-100 hover:border-gray-400 px-7 rounded-lg font-semibold text-base"
      onClick={() => handleAddToWish()}
    >
      Add to wishList
    </button>
  );
};
export default WishButton;
