import { Suspense } from "react";
import { IBook } from "@/types/books.type";
import BookCard from "@/components/homepage/BookCard";

const getBooks = async () => {
  const res = await fetch("http://localhost:3000/booksData.json");
  return res.json();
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
        All Books
      </h2>
      <Suspense fallback={<h1>Loading...</h1>}>
        <BooksShowcase />
      </Suspense>
    </div>
  );
};
export default Books;
