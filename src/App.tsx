
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './Folders/Home';
import ReviewPgae from './Folders/ReviewPgae';
import FavouritePage from './Folders/FavouritePage';
import ErrorPage from './Folders/ErrorPage';

function App() {


  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/review/:id" element={<ReviewPgae />} />
      <Route path="/favourites" element={< FavouritePage />} />

      <Route path="*" element={< ErrorPage />} />
    </Routes>
  );
}

export default App;
