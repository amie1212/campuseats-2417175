import { BrowserRouter, Routes, Route } from 'react-router'
import { AuthProvider } from './context/AuthProvider.jsx'
import { CartProvider } from './context/CartProvider.jsx'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
<<<<<<< HEAD
import RoleRoute from './components/RoleRoute.jsx'
=======
>>>>>>> cfe24ffb8404b13ecb3165d1b52dcbed57267b3c
import HomePage from './pages/HomePage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
<<<<<<< HEAD
import BecomeVendorPage from './pages/BecomeVendorPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import SeedPage from './pages/SeedPage.jsx'
=======
>>>>>>> cfe24ffb8404b13ecb3165d1b52dcbed57267b3c
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="vendor/:id" element={<VendorPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
<<<<<<< HEAD

=======
>>>>>>> cfe24ffb8404b13ecb3165d1b52dcbed57267b3c
              {/* Everything inside ProtectedRoute needs a signed-in user */}
              <Route element={<ProtectedRoute />}>
                <Route path="cart" element={<CartPage />} />
                <Route path="orders" element={<OrdersPage />} />
<<<<<<< HEAD
                <Route path="become-vendor" element={<BecomeVendorPage />} />
              </Route>

              {/* Role-based pages: UI only, firestore.rules does the real check */}
              <Route element={<RoleRoute roles={['vendor']} />}>
                <Route path="dashboard" element={<DashboardPage />} />
              </Route>
              <Route element={<RoleRoute roles={['admin']} />}>
                <Route path="admin" element={<AdminPage />} />
                {import.meta.env.DEV && <Route path="seed" element={<SeedPage />} />}
              </Route>

=======
              </Route>
>>>>>>> cfe24ffb8404b13ecb3165d1b52dcbed57267b3c
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
