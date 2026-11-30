import Book from "./Book"
export default function Bookslibrary({books}){
    return(
        <div>
        <h3>Book: {books.length} </h3>
        {
            books.map(book=> <Book book={book}></Book>)
        }
        </div>
    )
}
