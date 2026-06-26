import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Produk from './pages/Produk';
import Portofolio from './pages/Portofolio';
import Testimoni from './pages/Testimoni';
import HubungiKami from './pages/HubungiKami';

function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#FFF5F0]">
      <Navbar />
      <main className="flex-grow pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produk" element={<Produk />} />
          <Route path="/portofolio" element={<Portofolio />} />
          <Route path="/testimoni" element={<Testimoni />} />
          <Route path="/kontak" element={<HubungiKami />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
