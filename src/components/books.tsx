import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch } from '../redux/store'
import { addBook, getAllBooks, resetBooks } from '../redux/slices/book.slice';
import { selectedBooks } from '../redux/selectors/books.selectors';

interface Props {}

function Books(props: Props) {
    const {} = props
    const booksTot = useSelector(selectedBooks);
    const dispatch = useDispatch<AppDispatch>();
    return (
        <>
            <div>
                <p>books page</p>
                <div>
                    <button className='border mt-3'
                    onClick={()=>{
                        dispatch(addBook('BB3'))
                    }}
                    >
                        Add book
                    </button>
                </div>
                <div>
                    <button className='border mt-3'
                    onClick={()=>{
                        dispatch(getAllBooks(booksTot))
                    }}
                    >
                        get all books
                    </button>
                </div>
                <div>
                    <button
                    className='border mt-3'
                    onClick={()=>{
                        dispatch(resetBooks())
                        console.log('books rested')
                    }}
                    >
                        reset all books
                    </button>
                </div>
            </div>
        </>
    )
}

export default Books
