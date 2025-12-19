import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Development from './pages/Development';
import Internship from './pages/Internship';
import Ethics from './pages/Ethics';
import Contact from './pages/Contact';
import LUK123 from './pages/LUK123';
import LUK45 from './pages/LUK45';
import LUK67 from './pages/LUK67';
import LUK89 from './pages/LUK89';

const App: React.FC = () => {
  const location = useLocation();

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ontwikkeling" element={<Development />} />
          <Route path="/stage" element={<Internship />} />
          <Route path="/ethiek" element={<Ethics />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/luk-123" element={<LUK123 />} />
          <Route path="/luk-45" element={<LUK45 />} />
          <Route path="/luk-67" element={<LUK67 />} />
          <Route path="/luk-89" element={<LUK89 />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;