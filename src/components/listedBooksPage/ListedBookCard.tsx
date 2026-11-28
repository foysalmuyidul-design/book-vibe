import Image from "next/image";
import React from "react";

export interface Book {
  bookId: number;
  bookName: string;
  author: string;
  image: string;
  review: string;
  totalPages: number;
  rating: number;
  category: string;
  tags: string[];
  publisher: string;
  yearOfPublishing: number;
}

interface BookCardProps {
  book: Book;
  onViewDetails?: (bookId: number) => void;
}

const ListedBookCard: React.FC<BookCardProps> = ({ book, onViewDetails }) => {
  const {
    bookId,
    bookName,
    author,
    image,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = book;

  return (
    <div className="flex flex-col sm:flex-row gap-6 p-6 border border-gray-200 rounded-2xl bg-white">
      {/* Left Cover Image Container */}
      <div className="w-full sm:w-56 h-60 bg-[#131313]/5 rounded-2xl flex items-center justify-center p-6 shrink-0">
      <Image
                width={100}
                height={100}
                src={image}
                alt={bookName}
                className="h-full object-contain drop-shadow-md"
              />
        {/* <img
          src={image}
          alt={bookName}
          className="h-full object-contain drop-shadow-md"
        /> */}
      </div>

      {/* Right Book Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Title & Author */}
          <h2 className="text-2xl font-bold text-[#131313] font-serif">
            {bookName}
          </h2>
          <p className="text-gray-600 font-medium mt-2">By : {author}</p>

          {/* Tags & Year of Publishing */}
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <span className="font-bold text-[#131313]">Tag</span>
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-4 py-1 bg-[#23BE0A]/10 text-[#23BE0A] text-sm font-medium rounded-full"
              >
                #{tag}
              </span>
            ))}

            <span className="flex items-center gap-1.5 text-gray-600 text-sm ml-2">
              <svg
                className="w-4 h-4 text-gray-500"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              Year of Publishing: {yearOfPublishing}
            </span>
          </div>

          {/* Publisher & Total Pages */}
          <div className="flex flex-wrap items-center gap-6 mt-4 text-gray-500 text-sm">
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                />
              </svg>
              Publisher: {publisher}
            </span>

            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
              Page {totalPages}
            </span>
          </div>
        </div>

        {/* Horizontal Divider */}
        <hr className="my-4 border-gray-200" />

        {/* Bottom Badges & View Details Button */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-5 py-2 bg-[#328EFF]/15 text-[#328EFF] text-sm font-medium rounded-full">
            Category: {category}
          </span>
          <span className="px-5 py-2 bg-[#FFAC33]/15 text-[#FFAC33] text-sm font-medium rounded-full">
            Rating: {rating}
          </span>
          <button
            onClick={() => onViewDetails?.(bookId)}
            className="px-6 py-2 bg-[#23BE0A] hover:bg-green-700 text-white text-sm font-medium rounded-full transition cursor-pointer"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListedBookCard;
