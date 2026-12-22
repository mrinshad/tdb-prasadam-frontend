import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { CartProvider } from './features/cart/CartContext'
import { LanguageProvider } from './lib/language'
import { CataloguePage } from './pages/CataloguePage'
import { CheckoutPage } from './pages/CheckoutPage'
import { ConfirmationPage } from './pages/ConfirmationPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OrdersPage } from './pages/OrdersPage'

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<CataloguePage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="confirmation" element={<ConfirmationPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </CartProvider>
    </LanguageProvider>
  )
}
