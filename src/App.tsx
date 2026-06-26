import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { AdminProvider } from './context/AdminContext'
import { StoreLayout } from './components/layout/StoreLayout'
import { AdminLayout } from './components/layout/AdminLayout'
import { HomePage } from './pages/storefront/HomePage'
import { CollectionsPage } from './pages/storefront/CollectionsPage'
import { ProductDetailPage } from './pages/storefront/ProductDetailPage'
import { CartPage } from './pages/storefront/CartPage'
import { CheckoutPage } from './pages/storefront/CheckoutPage'
import { OrderConfirmedPage } from './pages/storefront/OrderConfirmedPage'
import { LoginPage } from './pages/storefront/LoginPage'
import { AccountPage } from './pages/storefront/AccountPage'
import { AboutPage } from './pages/storefront/AboutPage'
import { DashboardPage } from './pages/admin/DashboardPage'
import { StoreManagementPage } from './pages/admin/StoreManagementPage'
import { ProductInventoryPage } from './pages/admin/ProductInventoryPage'
import { AddProductPage } from './pages/admin/AddProductPage'
import { ManageVariantsPage } from './pages/admin/ManageVariantsPage'
import { BulkUploadLayout } from './pages/admin/bulk-upload/BulkUploadLayout'
import { BulkUploadImportPage } from './pages/admin/bulk-upload/BulkUploadImportPage'
import { BulkUploadImagesPage } from './pages/admin/bulk-upload/BulkUploadImagesPage'
import { BulkUploadCollectionsPage } from './pages/admin/bulk-upload/BulkUploadCollectionsPage'
import { BulkUploadValidationPage } from './pages/admin/bulk-upload/BulkUploadValidationPage'
import { BulkUploadProcessingPage } from './pages/admin/bulk-upload/BulkUploadProcessingPage'
import { BulkUploadHistoryPage } from './pages/admin/bulk-upload/BulkUploadHistoryPage'

export default function App() {
  return (
    <AppProvider>
      <AdminProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<StoreLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collections/:slug" element={<CollectionsPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-confirmed" element={<OrderConfirmedPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/about" element={<AboutPage />} />
            </Route>

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="store" element={<StoreManagementPage />} />
              <Route path="products" element={<ProductInventoryPage />} />
              <Route path="products/new" element={<AddProductPage />} />
              <Route path="products/new/variants" element={<ManageVariantsPage />} />
              <Route path="products/:id/variants" element={<ManageVariantsPage />} />
              <Route path="bulk-upload" element={<BulkUploadLayout />}>
                <Route index element={<Navigate to="import" replace />} />
                <Route path="import" element={<BulkUploadImportPage />} />
                <Route path="images" element={<BulkUploadImagesPage />} />
                <Route path="collections" element={<BulkUploadCollectionsPage />} />
                <Route path="validation" element={<BulkUploadValidationPage />} />
                <Route path="processing" element={<BulkUploadProcessingPage />} />
                <Route path="history" element={<BulkUploadHistoryPage />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AdminProvider>
    </AppProvider>
  )
}
