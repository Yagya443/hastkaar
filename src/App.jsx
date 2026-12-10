import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Collections from './pages/Collections.jsx';
import Craft from './pages/Craft.jsx';
import CustomOrders from './pages/CustomOrders.jsx';
import Contact from './pages/Contact.jsx';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="wrap page-head">
    <h1 className="h1">Page not found</h1>
    <p className="lede">That page does not exist.</p>
    <Link className="btn" to="/">
      Back to home
    </Link>
  </section>
);

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/craft" element={<Craft />} />
          <Route path="/custom-orders" element={<CustomOrders />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
