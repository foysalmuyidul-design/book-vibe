import { IBook } from "@/types/books.type";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import ReadButton from "../bookDetails/ReadButton";
import WishButton from "../bookDetails/WishButton";

const BookCard = ({ book }: { book: IBook }) => {
  // Fallback sample data matching your JSON if no prop is passed
  const bookData = book || {
    bookId: 1,
    bookName: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    image: "https://i.ibb.co.com/khHN7Pk/9780143454212.jpg",
    rating: 4.5,
    category: "Classic",
    tags: ["Fiction", "Romance"],
  };

  const { bookId, bookName, author, image, rating, category, tags } = bookData;

  return (
    <div className="hover:bg-amber-100/10 card  bg-base-100 border border-gray-200 rounded-2xl p-6 shadow-sm">
      {/* Book Cover Container */}
      <figure className="bg-[#F3F3F3] rounded-2xl py-8 px-12 flex justify-center items-center">
        <Image
          width={100}
          height={100}
          src={image}
          alt={bookName}
          className="h-44 w-auto object-contain rounded shadow-md"
        />
      </figure>

      {/* Card Body */}
      <div className="mt-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-3 mb-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="badge border-none bg-[#23BE0A]/10 text-[#23BE0A] font-medium px-4 py-3 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Book Title & Author */}
        <h2 className="font-serif text-2xl font-bold text-[#131313] mb-2">
          {bookName}
        </h2>
        <p className="text-[#131313]/80 font-medium text-base">By : {author}</p>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-gray-300 my-5"></div>

        {/* Footer: Category & Rating */}
        <div className="flex justify-between items-center text-[#131313]/80 font-medium">
          <span>{category}</span>
          <div className="flex items-center gap-2">
            <span>{rating.toFixed(2)}</span>
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 text-gray-700"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 mt-2">
        <ReadButton book={book} />

        <WishButton book={book} />
      </div>

      <Link href={`/${bookId}`}>
        <div className="flex items-center gap-4 mt-2">
          <button className="btn btn-outline border-gray-300 text-[#131313] hover:bg-gray-100 hover:border-gray-400 px-7 rounded-lg font-semibold text-base w-full">
            View Details
          </button>
        </div>
      </Link>
    </div>
  );
};

export default BookCard;
