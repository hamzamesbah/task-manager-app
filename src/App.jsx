import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddTask from './pages/AddTask';
import EditTask from './pages/EditTask';

function App() {
  return (
    <Router>
      <div className="min-h-screen p-4">
        <div className="container mx-auto max-w-6xl">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ajouter" element={<AddTask />} />
            <Route path="/modifier/:id" element={<EditTask />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
