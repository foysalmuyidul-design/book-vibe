import { Suspense } from "react";
import BookCard from "./BookCard";
import { IBook } from "@/types/books.type";

const getBooks = async () => {
  const res = await fetch("http://localhost:3000/booksData.json");
  return res.json();
};

const BooksShowcase = async () => {
  const booksData = await getBooks();
  const topRatedBooks: IBook[] = booksData.filter((book: IBook) => book.rating > 4.5);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
      {topRatedBooks.map((book:IBook, index:number) => (
        <BookCard key={index} book={book} />
      ))}
    </div>
  );
};

const Books = () => {
  return (
    <div className="my-15">
      <h2 className="mb-5 text-[40px] font-bold text-center font-['Playfair_Display']">
        Most Popular Books
      </h2>
      <Suspense fallback={<h1>Loading...</h1>}>
        <BooksShowcase />
      </Suspense>
    </div>
  );
};
export default Books;
