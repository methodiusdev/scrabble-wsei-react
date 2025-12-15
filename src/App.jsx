import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Home from './pages/Home';

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<Home />} />
        {/* TODO */}
        <Route path="*" element={<h1>404 - Nie znaleziono strony</h1>} />
      </Route>
    </Routes>
  );
}

export default App;
