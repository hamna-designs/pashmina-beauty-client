import { Outlet } from 'react-router';
import { CartSidebar } from './cart-sidebar';

export function Layout() {
  return (
    <>
      <Outlet />
      <CartSidebar />
    </>
  );
}
