import { Link } from 'react-router-dom';

export default function BookList({ books, onDelete }) {
  return (
    <div>
      <h2>Daftar Buku Tersedia</h2>
      {books.length === 0 ? <p>Tidak ada buku.</p> : (
        <div className="book-grid">
          {books.map((book) => (
            <div key={book.id} className="book-card">
              <h3>{book.title}</h3>
              <p>Penulis: {book.author}</p>              
              <div className="actions">
                <Link to={`/book/${book.id}`} className="btn-detail">Detail</Link>
                <Link to={`/edit/${book.id}`} className="btn-edit">Edit</Link>
                <button onClick={() => onDelete(book.id)} className="btn-delete">Hapus</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}