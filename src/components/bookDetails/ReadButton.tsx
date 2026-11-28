'use client'

import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books.type";
import { useContext } from "react";


const ReadButton = ({book}:{book: IBook}) => {

    const { readBooks, setReadBooks } = 
    useContext(BooksContext)

    const handleAddToRead = () => {

        if(readBooks.some((item:IBook) => item.bookId === book.bookId)){
            console.log('already added');
            console.log(readBooks);
        }else{
            setReadBooks([...readBooks, book])
            console.log(readBooks);
        }
        
        
    }



    return (
        <button className="btn btn-outline border-gray-300 text-[#131313] hover:bg-gray-100 hover:border-gray-400 px-7 rounded-lg font-semibold text-base" 
        onClick={() => handleAddToRead()}>
              Add to Read
            </button>
    );
};
export default ReadButton