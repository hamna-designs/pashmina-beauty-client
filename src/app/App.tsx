import { RouterProvider } from 'react-router';
import { router } from './routes';
import { CartProvider } from './context/cart-context';
import { AuthProvider } from './contexts/auth-context';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
        <Toaster 
          position="top-right" 
          richColors 
          toastOptions={{
            style: {
              background: 'var(--warm-white)',
              color: 'var(--foreground)',
              border: '1px solid var(--accent)',
            },
          }}
        />
      </CartProvider>
    </AuthProvider>
  );
}