import { Outlet, useLocation } from 'react-router-dom';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { CustomCursor } from './CustomCursor';
import { PageTransition } from './PageTransition';
import { BottomContactBar } from './BottomContactBar';

export function Layout() {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  return (
    <div className="relative min-h-screen bg-black text-white">
      <CustomCursor />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:text-black focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main-content">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      {!isContactPage && <BottomContactBar />}
      <Footer />
    </div>
  );
}
