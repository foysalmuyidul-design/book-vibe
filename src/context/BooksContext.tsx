"use client"

import { IBook } from "@/types/books.type";
import { createContext, Dispatch, ReactNode, SetStateAction, useState } from "react";


// 2. Define the shape of the context value
interface IBooksContextType {
  readBooks: IBook[];
  setReadBooks: Dispatch<SetStateAction<IBook[]>>;
  wishList: IBook[];
  setWishList: Dispatch<SetStateAction<IBook[]>>;
}




export const BooksContext = createContext<IBooksContextType | null>(null)

const BooksProvider = ({children}: {children: ReactNode}) => {
    const [readBooks, setReadBooks] = useState<IBook[]>([])
    const [wishList, setWishList] = useState<IBook[]>([])

    const sharedData: IBooksContextType = {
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