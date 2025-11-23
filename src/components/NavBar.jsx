import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>RakBuku</h1>
      <div className="links">
        <Link to="/">Daftar Buku</Link>
        <Link to="/add" className="btn-add">Tambah Buku</Link>
      </div>
    </nav>
  );
}