import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { useDebounce } from "react-use";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [bookInfo, setBookInfo] = useState([]);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  const fetchSearchTerm = async () => {
    const response = await axios.get(
      `https://openlibrary.org/search.json?title=${debouncedSearchTerm}`,
    );
    console.log(response);
    setBookInfo(response.data.docs);
  };

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm]);

  useEffect(() => {
    fetchSearchTerm();
  }, [debouncedSearchTerm]);

  return (
    <div className="App">
      <h1>Find a book</h1>
      <input
        placeholder="Find your book here"
        type="text"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {bookInfo.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
