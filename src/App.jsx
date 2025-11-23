import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import BookDetail from './components/BookDetail';
import './App.css';

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "Laskar Pelangi", author: "Andrea Hirata", date: "2005-01-01", publisher: "Bentang Pustaka" },
    { id: 2, title: "Bumi Manusia", author: "Pramoedya A. Toer", date: "1980-08-25", publisher: "Hasta Mitra" },
  ]);

  const deleteBook = (id) => {
    if(window.confirm("Yakin ingin menghapus buku ini?")) {
      setBooks(books.filter(book => book.id !== id));
    }
  };

  const addBook = (newBook) => {
    const bookWithId = { ...newBook, id: Date.now() };
    setBooks([...books, bookWithId]);
  };

  const editBook = (updatedBook) => {
    setBooks(books.map(book => (book.id === updatedBook.id ? updatedBook : book)));
  };

  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<BookList books={books} onDelete={deleteBook} />} />

          <Route path="/add" element={<BookForm onSubmit={addBook} />} />

          <Route path="/edit/:id" element={<BookForm onSubmit={editBook} books={books} isEdit={true} />} />

          <Route path="/book/:id" element={<BookDetail books={books} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;