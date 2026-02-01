import { Outlet, useLocation } from '@tanstack/react-router';
import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import StickyButtons from './StickyButtons';
import ScrollToTop from './ScrollToTop';

export default function Layout() {
  const location = useLocation();

  // Smooth scroll to top on route change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <StickyButtons />
      <ScrollToTop />
    </div>
  );
}
