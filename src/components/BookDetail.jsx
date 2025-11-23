import { useParams, Link } from 'react-router-dom';

export default function BookDetail({ books }) {
  const { id } = useParams();
  const book = books.find(b => b.id === parseInt(id));

  if (!book) return <h2>Buku tidak ditemukan!</h2>;

  return (
    <div className="detail-container">
      <h2>{book.title}</h2>
      <p><strong>Penulis:</strong> {book.author}</p>
      <p><strong>Penerbit:</strong> {book.publisher}</p>
      <p><strong>Tanggal Publikasi:</strong> {book.date}</p>
      <br />
      <Link to="/" className="btn-back">Kembali</Link>
    </div>
  );
}