
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import { Instagram, Facebook, Twitter } from 'lucide-react';

// Updated Footer with Social Icons and EZIO credit
const Footer = () => (
  <footer className="bg-brand-dark text-white py-16 border-t border-gray-700 mt-auto">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
      <div className="space-y-4">
        <h3 className="font-serif text-3xl font-bold text-brand-primary">Segunda Vida</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Reinventando la moda sostenible. Cada prenda cuenta una historia, sé parte del siguiente capítulo.
        </p>
        {/* Social Media Icons */}
        <div className="flex space-x-4 pt-2">
          <a href="#" className="text-gray-400 hover:text-brand-primary hover:scale-110 transition-all" aria-label="Instagram">
            <Instagram size={24} />
          </a>
          <a href="#" className="text-gray-400 hover:text-brand-primary hover:scale-110 transition-all" aria-label="Facebook">
            <Facebook size={24} />
          </a>
          <a href="#" className="text-gray-400 hover:text-brand-primary hover:scale-110 transition-all" aria-label="Twitter">
            <Twitter size={24} />
          </a>
        </div>
      </div>
      
      <div>
        <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Enlaces</h4>
        <ul className="space-y-3 text-sm text-gray-400">
          <li><Link to="/html/contact" className="hover:text-white hover:translate-x-1 transition-transform inline-block">Sobre Nosotros</Link></li>
          <li><Link to="/html/catalog" className="hover:text-white hover:translate-x-1 transition-transform inline-block">Catálogo</Link></li>
          <li><Link to="/html/legal" className="hover:text-white hover:translate-x-1 transition-transform inline-block">Política de Privacidad</Link></li>
        </ul>
      </div>
      
      <div>
        <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Ayuda</h4>
        <ul className="space-y-3 text-sm text-gray-400">
          <li><Link to="/html/legal" className="hover:text-white hover:translate-x-1 transition-transform inline-block">Envíos y Devoluciones</Link></li>
          <li><Link to="/html/contact" className="hover:text-white hover:translate-x-1 transition-transform inline-block">Preguntas Frecuentes</Link></li>
          <li><Link to="/html/contact" className="hover:text-white hover:translate-x-1 transition-transform inline-block">Contacto</Link></li>
        </ul>
      </div>
      
      <div>
        <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Suscríbete</h4>
        <p className="text-xs text-gray-500 mb-4">Recibe novedades y ofertas exclusivas.</p>
        <div className="flex">
          <input type="email" placeholder="Tu email" className="bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-l-lg focus:outline-none focus:border-brand-primary text-sm w-full transition-colors" />
          <button className="bg-brand-primary hover:bg-green-600 px-6 py-3 rounded-r-lg font-bold text-sm transition-colors">OK</button>
        </div>
      </div>
    </div>
    
    {/* Bottom Bar with EZIO Credit */}
    <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
      <p>© 2023 Segunda Vida. Todos los derechos reservados.</p>
      <div className="flex items-center gap-1 opacity-80 hover:opacity-100 transition-opacity group cursor-default">
        <span className="flex items-center gap-1">
           Creada por <a href="https://www.ezio.so" target="_blank" rel="noopener noreferrer" className="text-brand-primary font-bold tracking-widest group-hover:text-white transition-colors">EZIO</a>
        </span>
      </div>
    </div>
  </footer>
);

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  // Don't show navbar/footer on Admin page for cleaner dashboard look
  const isAdmin = location.pathname.includes('admin');

  return (
    <div className="flex flex-col min-h-screen font-sans text-brand-dark">
      {!isAdmin && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!isAdmin && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Map specific HTML file requests to Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Home />} />
          
          {/* html/ folder mapping */}
          <Route path="/html/catalog" element={<Catalog />} />
          <Route path="/html/product-detail/:id" element={<ProductDetail />} />
          <Route path="/html/cart" element={<Cart />} />
          <Route path="/html/checkout" element={<Checkout />} />
          <Route path="/html/login" element={<Login />} />
          <Route path="/html/profile" element={<Profile />} />
          <Route path="/html/contact" element={<Contact />} />
          <Route path="/html/legal" element={<Legal />} />
          
          {/* html admin/ folder mapping */}
          <Route path="/html-admin/admin" element={<Admin />} />
          <Route path="/html-admin/login" element={<Login />} />
          
          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
