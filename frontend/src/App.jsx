import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import BookForm from './components/AddBook';
import BookUpdateForm from './components/BookUpdate';
import FncDisplayBooks from './components/DsplyBk_fncCompt';
import DeleteBook from './components/Delete_Book';

export default function App() {
  return (
    <Router>
      <div className="container">
        <h2 className="text-center">On-Line Book Library using React</h2>
        <nav className="navbar navbar-expand-lg navbar-light bg-success px-3 my-3">
          <Link to="/" className="navbar-brand">Add a Book</Link>
          <Link to="/DisplayBooksF1" className="navbar-brand">Display All Books</Link>
        </nav>
        <Routes>
          <Route path="/" element={<BookForm />} />
          <Route path="/edit/:id" element={<BookUpdateForm />} />
          <Route path="/Delete/:id" element={<DeleteBook />} />
          <Route path="/DisplayBooksF1" element={<FncDisplayBooks />} />
        </Routes>
      </div>
    </Router>
  );
}
