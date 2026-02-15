import { RouterProvider } from 'react-router';
import { AuthProvider } from './AuthContext';
import { Toaster } from './components/ui/sonner';
import { router } from './routes';

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" theme="dark" />
    </AuthProvider>
  );
}

export default App;