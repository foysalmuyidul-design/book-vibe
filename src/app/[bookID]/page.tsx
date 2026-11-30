import ReadButton from "@/components/bookDetails/ReadButton";
import WishButton from "@/components/bookDetails/WishButton";
import { IBook } from "@/types/books.type";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";

const getBookById = async (bookID: string): Promise<IBook | undefined> => {



  try{
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/booksData.json`, {
    cache: "no-store",
  });

  if (!res.ok) {
      throw new Error(`Failed to fetch books: ${res.status}`);
    }

    const books: IBook[] = await res.json();
    return books.find((book) => book.bookId === Number(bookID));
  

  } catch (error){
    console.error("Error fetching books data: ", error);
    return undefined;
  }
  
};

const ParamsSuspenseSolve = async ({
  params,
}: {
  params: Promise<{ bookID: string }>;
}) => {
  const { bookID } = await params;
  const book = await getBookById(bookID);

  if (!book) {
    notFound();
  }

  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = book;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        {/* Left Column: Book Cover */}
        <div className="bg-[#F3F3F3] rounded-2xl p-12 flex justify-center items-center">
          <Image
            src={image}
            alt={bookName}
            width={340}
            height={480}
            className="w-auto max-h-[460px] object-contain rounded-lg shadow-lg"
            priority
          />
        </div>

        {/* Right Column: Book Details */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Title & Author */}
            <h1 className="font-serif text-4xl font-bold text-[#131313] mb-3">
              {bookName}
            </h1>
            <p className="text-[#131313]/80 text-lg font-medium mb-5">
              By : {author}
            </p>

            {/* Category */}
            <div className="border-y border-gray-200 py-3.5 mb-6">
              <p className="text-[#131313]/80 text-lg font-medium">
                {category}
              </p>
            </div>

            {/* Review */}
            <p className="text-[#131313]/70 leading-relaxed mb-6">
              <span className="font-bold text-[#131313]">Review : </span>
              {review}
            </p>

            {/* Tags */}
            <div className="flex items-center flex-wrap gap-3 pb-6 border-b border-gray-200">
              <span className="font-bold text-[#131313] mr-2">Tag</span>
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="badge border-none bg-[#23BE0A]/10 text-[#23BE0A] font-medium px-4 py-3.5 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Metadata Rows */}
            <div className="my-6 space-y-3 max-w-sm">
              <div className="grid grid-cols-2 text-base">
                <span className="text-[#131313]/70">Number of Pages:</span>
                <span className="font-semibold text-[#131313]">
                  {totalPages}
                </span>
              </div>
              <div className="grid grid-cols-2 text-base">
                <span className="text-[#131313]/70">Publisher:</span>
                <span className="font-semibold text-[#131313]">
                  {publisher}
                </span>
              </div>
              <div className="grid grid-cols-2 text-base">
                <span className="text-[#131313]/70">Year of Publishing:</span>
                <span className="font-semibold text-[#131313]">
                  {yearOfPublishing}
                </span>
              </div>
              <div className="grid grid-cols-2 text-base">
                <span className="text-[#131313]/70">Rating:</span>
                <span className="font-semibold text-[#131313]">{rating}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 mt-2">
            <ReadButton book={book} />

            <WishButton book={book} />
          </div>
        </div>
      </div>
    </div>
  );
};

const Page = ({ params }: { params: Promise<{ bookID: string }> }) => {
  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <ParamsSuspenseSolve params={params} />
    </Suspense>
  );
};
export default Page;
