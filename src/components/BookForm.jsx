import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function BookForm({ onSubmit, books, isEdit }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    date: '',
    publisher: ''
  });

  useEffect(() => {
    if (isEdit && books) {
      const bookToEdit = books.find(b => b.id === parseInt(id));
      if (bookToEdit) setFormData(bookToEdit);
    }
  }, [isEdit, id, books]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    navigate('/');
  };

  return (
    <div className="form-container">
      <h2>{isEdit ? 'Edit Buku' : 'Tambah Buku Baru'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Judul Buku</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Penulis</label>
          <input type="text" name="author" value={formData.author} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Tahun Terbit</label>
          <input type="number" name="date" value={formData.date} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Penerbit</label>
          <input type="text" name="publisher" value={formData.publisher} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn-save">Simpan</button>
      </form>
    </div>
  );
}