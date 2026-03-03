import { Outlet } from 'react-router';
import { Navbar } from './components/navbar';
import { Footer } from './components/footer';
import { CartSidebar } from './components/cart-sidebar';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen font-sans antialiased">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}