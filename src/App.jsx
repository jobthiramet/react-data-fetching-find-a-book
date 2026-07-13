import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      setError("");
      return;
    }

    // debounce: รอพิมพ์จบก่อนค่อยเรียก API (ลดการกินโควต้า)
    const timeoutId = setTimeout(async () => {
      try {
        setError("");
        const response = await axios.get(
          `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
        );
        setBooks(response.data.items || []);
      } catch (err) {
        console.error(err);
        setBooks([]);
        if (err.response?.status === 429) {
          setError(
            "Google Books API โควต้าเต็มชั่วคราว (429) — ลองใหม่ภายหลัง หรือวันถัดไป"
          );
        } else {
          setError("ค้นหาไม่สำเร็จ กรุณาลองใหม่");
        }
      }
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {error && <p className="error">{error}</p>}
      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.volumeInfo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
