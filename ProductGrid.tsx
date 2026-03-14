import React from 'react';
import { ShoppingBag, User, Search, Menu } from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';
import { loginWithGoogle, logout } from '../services/authService';

interface NavbarProps {
  user: FirebaseUser | null;
}

export const Navbar: React.FC<NavbarProps> = ({ user }) => {
  return (
    <nav className="sticky top-0 z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-serif font-bold text-stone-900 tracking-tight">
              Stitch & Soul
            </h1>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
              <a href="#" className="hover:text-stone-900 transition-colors">Shop</a>
              <a href="#" className="hover:text-stone-900 transition-colors">Categories</a>
              <a href="#" className="hover:text-stone-900 transition-colors">About</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-stone-600 hover:text-stone-900 transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2 text-stone-600 hover:text-stone-900 transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-stone-900 rounded-full"></span>
            </button>
            
            {user ? (
              <div className="flex items-center gap-3 pl-4 border-l border-stone-200">
                <img 
                  src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
                  alt={user.displayName || 'User'} 
                  className="w-8 h-8 rounded-full border border-stone-200"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={logout}
                  className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button 
                onClick={loginWithGoogle}
                className="flex items-center gap-2 bg-stone-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-stone-800 transition-all shadow-sm"
              >
                <User size={16} />
                Sign In
              </button>
            )}
            
            <button className="md:hidden p-2 text-stone-600">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
