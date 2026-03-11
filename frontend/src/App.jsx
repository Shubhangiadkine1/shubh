import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateAccount from './pages/CreateAccount';
import SendMoney from './pages/SendMoney';
import AccountDetails from './pages/AccountDetails';
import DocumentUpload from './pages/DocumentUpload';
import Home from './pages/Home';
import Footer from './components/Footer';
import Header from './components/Header';
import Loader from './components/Loader';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Features from './pages/Features';

// Admin Layout & Pages
import AdminLayout from './admin/AdminLayout';
import DashboardPage from './admin/pages/DashboardPage';
import UsersPage from './admin/pages/UsersPage';
import PendingPage from './admin/pages/PendingPage';
import DocumentsPage from './admin/pages/DocumentsPage';
import AllAccountsPage from './admin/pages/AllAccountsPage';
import { Suspense } from 'react';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  const { user, loading } = useAuth();
  const location = useLocation();
  
  // Only login and register are auth pages (no header/footer)
  const isAuthPage = ['/login', '/register'].includes(location.pathname);
  // Admin pages have their own layout
  const isAdminPage = location.pathname.startsWith('/admin');

  if (loading) {
    return <Loader />;
  }

  return (
    <Suspense fallback={<Loader />}>
      {/* Show header only on non-auth and non-admin pages */}
      {!isAuthPage && !isAdminPage && <Header />}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
                <Route path="/About" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={!user ? <Login /> : (
          user?.role === 'admin' ? <Navigate to="/admin" replace /> : <Navigate to="/dashboard" replace />
        )} />
        <Route path="/register" element={!user ? <Register /> : (
          user?.role === 'admin' ? <Navigate to="/admin" replace /> : <Navigate to="/dashboard" replace />
        )} />
        
        {/* User Routes */}
        <Route path="/dashboard" element={
          user && user?.role !== 'admin' ? <Dashboard /> : <Navigate to="/login" replace />
        } />
        <Route path="/create-account" element={
          user && user?.role !== 'admin' ? <CreateAccount /> : <Navigate to="/dashboard" replace />
        } />
        <Route path="/send-money/:accountId" element={
          user && user?.role !== 'admin' ? <SendMoney /> : <Navigate to="/dashboard" replace />
        } />
        <Route path="/account/:accountId" element={
          user && user?.role !== 'admin' ? <AccountDetails /> : <Navigate to="/dashboard" replace />
        } />
        <Route path="/documents" element={
          user && user?.role !== 'admin' ? <DocumentUpload /> : <Navigate to="/dashboard" replace />
        } />
        
        {/* Admin Routes with Layout */}
        <Route path="/admin" element={user?.role === 'admin' ? <AdminLayout /> : <Navigate to="/" replace />}>
          <Route index element={<DashboardPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="pending" element={<PendingPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="accounts" element={<AllAccountsPage />} />
        </Route>
        
        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      
      {/* Show footer only on non-auth and non-admin pages */}
      {!isAuthPage && !isAdminPage && <Footer />}
      
      <ToastContainer position="top-right" autoClose={3000} />
    </Suspense>
  );
}

export default App;