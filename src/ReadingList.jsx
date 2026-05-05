import { useState } from "react";
import styles from "./ReadingList.module.css";
import BookDrawer from "./BookDrawer";

const INITIAL_BOOKS = [
  { id: "1", title: "The Pragmatic Programmer", author: "David Thomas & Andrew Hunt", isRead: true },
  { id: "2", title: "Clean Code", author: "Robert C. Martin", isRead: true },
  { id: "3", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", isRead: false },
  { id: "4", title: "A Philosophy of Software Design", author: "John Ousterhout", isRead: false },
  { id: "5", title: "The Staff Engineer's Path", author: "Tanya Reilly", isRead: false },
];

const EMPTY_FORM = { title: "", author: "" };

export default function ReadingList() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim()) {
      setError("Both title and author are required.");
      return;
    }
    setBooks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: form.title.trim(), author: form.author.trim(), isRead: false },
    ]);
    setForm(EMPTY_FORM);
    setError("");
  }

  return (
    <div>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.fields}>
          <input
            className={styles.input}
            type="text"
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
          />
          <input
            className={styles.input}
            type="text"
            name="author"
            placeholder="Author"
            value={form.author}
            onChange={handleChange}
          />
          <button className={styles.button} type="submit">Add book</button>
        </div>
        {error && <p className={styles.error}>{error}</p>}
      </form>

      <ul className={styles.list}>
        {books.map((book) => (
          <li
            key={book.id}
            className={`${styles.item} ${book.isRead ? styles.isRead : ""}`}
            onClick={() => setSelectedBook(book)}
            style={{ cursor: "pointer" }}
          >
            <span className={`${styles.badge} ${book.isRead ? styles.read : styles.unread}`}>
              {book.isRead ? "Read" : "Unread"}
            </span>
            <div>
              <p className={styles.title}>{book.title}</p>
              <p className={styles.author}>{book.author}</p>
            </div>
          </li>
        ))}
      </ul>

      <BookDrawer book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
}
