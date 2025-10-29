'use client';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, X, LogIn, UserPlus } from 'lucide-react';
import { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [showMenu, setShowMenu] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <nav className="bg-black/70 backdrop-blur-md text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Meseret Hotel</h1>

        {user ? (
          <div className="flex items-center gap-4">
            <span>Welcome, {user.fullName}</span>
            <button onClick={logout} className="btn btn-outline">Logout</button>
          </div>
        ) : (
          <button onClick={() => setShowMenu(!showMenu)} className="md:hidden">
            {showMenu ? <X /> : <Menu />}
          </button>
        )}

        {/* Desktop */}
        <div className="hidden md:flex gap-4">
          <button onClick={() => setShowLogin(true)} className="flex items-center gap-2"><LogIn size={18} /> Login</button>
          <button onClick={() => setShowRegister(true)} className="flex items-center gap-2"><UserPlus size={18} /> Register</button>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMenu && !user && (
        <div className="md:hidden mt-4 flex flex-col gap-2">
          <button onClick={() => { setShowLogin(true); setShowMenu(false); }}>Login</button>
          <button onClick={() => { setShowRegister(true); setShowMenu(false); }}>Register</button>
        </div>
      )}

      {/* Modals */}
      {showLogin && <LoginForm onClose={() => setShowLogin(false)} />}
      {showRegister && <RegisterForm onClose={() => setShowRegister(false)} />}
    </nav>
  );
}