import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [availableBooks, setAvailabeBooks] = useState(false);

  const url = availableBooks ? "/api/books/available" : "/api/books";

  useEffect(() => {
    const getBooks = async () => {
      setLoading(true);
      try {
        setError(false);
        const [response] = await Promise.all([
          axios.get(url),
          new Promise((resolve) => setTimeout(resolve, 700))
        ]);
        setBooks(response.data);
      } catch (error) {
        setError(true);
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };
    getBooks();
  }, [url]);

  const renderContent = () => {
    if (loading) {
      return <p>Loading....</p>;
    }
  
    if (error) {
      return <p>Error encountered.</p>;
    }
  
    if (books.length === 0) {
      return <p>There are no books in the library.</p>;
    }
    
    return (
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} - {book.available ? "Available" : "Not available"}
          </li>
        ))}
      </ul>
    )
  }


  return (
    <>
      <label>
        <input 
          type="checkbox"
          checked={availableBooks}
          onChange={(e) => setAvailabeBooks(e.target.checked)}
        />
        Show Available Books Only
      </label>
      {renderContent()}
    </>
  );
}

export default App;
