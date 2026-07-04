import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("react js");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const fetchBooks = async () => {
        try {
          const res = await axios.get(
            `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
          );
          setBooks(res.data.items || []);
        } catch (error) {
          console.log(error);
        }
      };

      fetchBooks();
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.volumeInfo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;