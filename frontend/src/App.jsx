import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import CustomizePage from './pages/CustomizePage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import CheckoutPage from './pages/CheckoutPage';
import AccountPage from './pages/AccountPage';

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections/:slug" element={<CollectionPage />} />
          <Route path="/customize/:slug" element={<CustomizePage />} />
          <Route path="/book-appointment" element={<BookAppointmentPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
