import { useState, useLayoutEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import CartDrawer from './order/CartDrawer';
import PatronSelector from './order/PatronSelector';
import ConfettiAnimation from './ConfettiAnimation';
import { patronAPI } from '../services/api';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { AnimatePresence } from 'framer-motion';

import BottomNavigation from './BottomNavigation';
import OrderPage from '../pages/OrderPage';
import PatronPage from '../pages/PatronPage';
import HistoryPage from '../pages/HistoryPage';
import AdminPage from '../pages/AdminPage';
import TopBar from './TopBar';

const AuthenticatedApp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [location.key]);

  const [cartOpen, setCartOpen] = useState(false);
  const [choosingPatron, setChoosingPatron] = useState(false);
  const [success, setSuccess] = useState(false);
  const { data: patrons } = useQuery({
    queryKey: ['patrons'],
    queryFn: patronAPI.getPatrons,
  });

  return (
    <>
      <TopBar />
      <Box sx={{
        pt: 'var(--content-padding-top)',
        pb: 'var(--content-padding-bottom)',
        minHeight: '100vh'
      }}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<OrderPage key={location.key} />} />
            <Route path="/patrons" element={<PatronPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </AnimatePresence>
      </Box>
      <BottomNavigation onCart={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)}
        onPatronSelect={() => setChoosingPatron(true)} onOrderSuccess={() => setSuccess(true)} />
      <PatronSelector onCreate={() => {
        setChoosingPatron(false);
        setCartOpen(false);
        navigate('/patrons');
      }} open={choosingPatron} onClose={() => setChoosingPatron(false)} patrons={patrons || []} />
      <ConfettiAnimation open={success} onClose={() => setSuccess(false)} />
    </>
  );
};

export default AuthenticatedApp;