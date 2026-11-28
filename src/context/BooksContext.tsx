"use client"

import { IBook } from "@/types/books.type";
import { createContext, Dispatch, ReactNode, SetStateAction, useState } from "react";


// 2. Define the shape of the context value
interface BooksContextType {
  readBooks: IBook[];
  setReadBooks: Dispatch<SetStateAction<IBook[]>>;
  wishList: IBook[];
  setWishList: Dispatch<SetStateAction<IBook[]>>;
}

// 3. Define the props for the Provider component
interface BooksProviderProps {
  children: ReactNode;
}

export const BooksContext = createContext({})

const BooksProvider = ({children}: {children: ReactNode}) => {
    const [readBooks, setReadBooks] = useState([])
    const [wishList, setWishList] = useState([])

    const sharedData = {
        readBooks,
        setReadBooks,
        wishList, 
        setWishList
    }

    return (
        <BooksContext.Provider value={sharedData}>{children}</BooksContext.Provider>
    );
};
export default BooksProvider