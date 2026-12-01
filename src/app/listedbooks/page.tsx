"use client";

import ListedBookCard from "@/components/listedBooksPage/ListedBookCard";
import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import { useContext, useState } from "react";

const Page = () => {
  const booksContext = useContext(BooksContext);

  const [sortBy, setSortBy] = useState<"" | "rating" | "pages" | "year">("");

  // Guard clause to satisfy TypeScript's null check
  if (!booksContext) {
    throw new Error("Page must be used within a BooksProvider");
  }

  const { readBooks, wishList } = booksContext;

  const handleSetSortBy = (sortByValue: "rating" | "pages" | "year") => {
    setSortBy(sortByValue);
  };

  const sortBooks = (books: IBook[]) => {
    const sortedBooks = [...books];

    if (sortBy === "rating") {
      sortedBooks.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "pages") {
      sortedBooks.sort((a, b) => b.totalPages - a.totalPages);
    } else if (sortBy === "year") {
      sortedBooks.sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
    }

    return sortedBooks;
  };

  const sortedReadBooks = sortBooks(readBooks);
  const sortedWishBooks = sortBooks(wishList);

  return (
    <div>
      <h2 className="text-center bg-[#f3f3f3] py-5 rounded-xl text-2xl font-bold mb-5">
        Books
      </h2>

      <div className="flex justify-center w-full mt-6 mb-18">
        <div className="dropdown dropdown-center">
          {/* Green Button */}
          <div
            tabIndex={0}
            role="button"
            className="btn w-48 bg-[#23BE0A] hover:bg-[#1fa809] text-white border-none rounded-lg font-semibold text-base flex items-center justify-center gap-2"
          >
            <span>Sort By</span>
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
          </div>

          {/* Dropdown Menu */}
          <ul
            tabIndex={-1}
            className="dropdown-content menu bg-[#F4F4F5] rounded-b-lg z-10 w-48 p-2 shadow-sm text-[#131313]/80"
          >
            <li>
              <p
                onClick={() => handleSetSortBy("rating")}
                className="justify-center py-2 hover:bg-[#E4E4E7]"
              >
                Rating
              </p>
            </li>
            <li>
              <p
                onClick={() => handleSetSortBy("pages")}
                className="justify-center py-2 hover:bg-[#E4E4E7]"
              >
                Number of pages
              </p>
            </li>
            <li>
              <p
                onClick={() => handleSetSortBy("year")}
                className="justify-center py-2 hover:bg-[#E4E4E7]"
              >
                Publisher year
              </p>
            </li>
          </ul>
        </div>
      </div>

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-lift">
        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Read Books"
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          {readBooks.length > 0 ? (
            sortedReadBooks.map((book) => (
              <ListedBookCard key={book.bookId} book={book} />
            ))
          ) : (
            <p>Nothing Added in Read Books</p>
          )}
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Wishlist Books"
          defaultChecked
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          {wishList.length > 0 ? (
            sortedWishBooks.map((book) => (
              <ListedBookCard key={book.bookId} book={book} />
            ))
          ) : (
            <p>Nothing Added in wish list</p>
          )}
        </div>
      </div>
    </div>
  );
};
export default Page;
