import { Suspense } from "react";
import BookCard from "./BookCard";
import { IBook } from "@/types/books.type";
import { unstable_rethrow } from "next/navigation";

const getBooks = async () => {

  try{
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/booksData.json`);
  return res.json();

  } catch (error){
    unstable_rethrow(error); // Lets Next.js handle prerender signals
    console.error("Error fetching books data: ", error);
    return [];
  }
  
};

const BooksShowcase = async () => {
  const booksData = await getBooks();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
      {booksData.map((book:IBook, index:number) => (
        <BookCard key={index} book={book} />
      ))}
    </div>
  );
};

const Books = () => {
  return (
    <div className="my-15">
      <h2 className="mb-5 text-[40px] font-bold text-center font-['Playfair_Display']">
        Books
      </h2>
      <Suspense fallback={<h1>Loading...</h1>}>
        <BooksShowcase />
      </Suspense>
    </div>
  );
};
export default Books;
