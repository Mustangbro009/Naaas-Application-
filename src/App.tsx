/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/layout/WhatsAppButton';
import PageTransition from './components/layout/PageTransition';

// Public Pages
import Home from './pages/Home';
import Divisions from './pages/Divisions';
import BusinessDetail from './pages/BusinessDetail';
import NaaasBuilders from './pages/NaaasBuilders';
import NRBInvestors from './pages/NRBInvestors';
import Contact from './pages/Contact';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import Media from './pages/Media';
import Careers from './pages/Careers';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminProperties from './pages/admin/Properties';
import AdminLeads from './pages/admin/Leads';
import AdminMedia from './pages/admin/Media';
import AdminBookings from './pages/admin/Bookings';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      {/* @ts-ignore */}
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/about" element={<PageTransition><NaaasBuilders /></PageTransition>} />
        <Route path="/businesses" element={<PageTransition><Divisions /></PageTransition>} />
        <Route path="/businesses/:slug" element={<PageTransition><BusinessDetail /></PageTransition>} />
        <Route path="/properties" element={<PageTransition><Properties /></PageTransition>} />
        <Route path="/properties/:slug" element={<PageTransition><PropertyDetails /></PageTransition>} />
        <Route path="/media" element={<PageTransition><Media /></PageTransition>} />
        <Route path="/career" element={<PageTransition><Careers /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/nrb-investors" element={<PageTransition><NRBInvestors /></PageTransition>} />

        {/* Auth Routes */}
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/register" element={<PageTransition><Register /></PageTransition>} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<PageTransition><AdminDashboard /></PageTransition>} />
        <Route path="/admin/properties" element={<PageTransition><AdminProperties /></PageTransition>} />
        <Route path="/admin/leads" element={<PageTransition><AdminLeads /></PageTransition>} />
        <Route path="/admin/media" element={<PageTransition><AdminMedia /></PageTransition>} />
        <Route path="/admin/bookings" element={<PageTransition><AdminBookings /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Helmet>
          <title>NAAAS Holding Venture BD Ltd | Invest in Tomorrow</title>
          <meta name="description" content="NAAAS Holding Venture BD Ltd gives NRB investors safe, legally transparent, high-yield entry into Bangladesh's fastest-growing property market." />
          <meta name="keywords" content="NAAAS Holding, Real Estate Bangladesh, NRB Investment, Sylhet Property, Luxury Villas" />
          <meta property="og:title" content="NAAAS Holding Venture BD Ltd" />
          <meta property="og:description" content="Invest in the future of Bangladesh with NAAAS Holding. Premium real estate, logistics, and eco-resorts." />
          <meta property="og:type" content="website" />
        </Helmet>
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-500">
          <Header />
          <main className="flex-grow">
            <AnimatedRoutes />
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}
