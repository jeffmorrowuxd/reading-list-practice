import { useState } from "react";
import styles from "./BookDrawer.module.css";

export default function BookDrawer({ book, onClose }) {
  const [closing, setClosing] = useState(false);

  if (!book) return null;

  function handleClose() {
    setClosing(true);
    setTimeout(onClose, 250);
  }

  return (
    <>
      <div className={`${styles.backdrop} ${closing ? styles.backdropOut : ""}`} onClick={handleClose} />
      <div className={`${styles.drawer} ${closing ? styles.drawerOut : ""}`}>
        <button className={styles.close} onClick={handleClose} aria-label="Close">✕</button>

        <div className={styles.body}>
          <span className={`${styles.badge} ${book.isRead ? styles.read : styles.unread}`}>
            {book.isRead ? "Read" : "Unread"}
          </span>
          <h2 className={styles.title}>{book.title}</h2>
          <p className={styles.author}>{book.author}</p>
        </div>
      </div>
    </>
  );
}
