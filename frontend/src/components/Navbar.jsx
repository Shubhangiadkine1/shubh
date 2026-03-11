import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white shadow">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 text-white p-2 rounded-lg">🔰</div>
        <div>
          <h1 className="font-bold text-lg">BankSecure</h1>
          <p className="text-xs text-gray-500">Fortress of Trust</p>
        </div>
      </div>

      <div className="flex gap-8 items-center">
        {/* Public links - always visible */}
        <Link to="/" className="hover:text-blue-600 transition">
          Home
        </Link>
        <Link to="/features" className="hover:text-blue-600 transition">
          Features
        </Link>
        <Link to="/about" className="hover:text-blue-600 transition">
          About
        </Link>
        <Link to="/contact" className="hover:text-blue-600 transition">
          Contact
        </Link>

        {/* Conditional links based on auth status */}
        {user ? (
          <>
            {user.role === 'admin' ? (
              <Link to="/admin" className="hover:text-blue-600 transition">
                Admin Dashboard
              </Link>
            ) : (
              <Link to="/dashboard" className="hover:text-blue-600 transition">
                Dashboard
              </Link>
            )}
            <button 
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-blue-600 transition">
              Login
            </Link>
            <Link 
              to="/register" 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;