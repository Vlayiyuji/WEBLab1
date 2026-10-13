import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { BottomNav } from './BottomNav';
import { FloatingActions } from './FloatingActions';

export function Layout() {
  return (
    <div className="app-shell flex min-h-screen flex-col">
      <Header />
      <main className="app-shell__main flex-1">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <FloatingActions />
      <ScrollRestoration />
    </div>
  );
}
