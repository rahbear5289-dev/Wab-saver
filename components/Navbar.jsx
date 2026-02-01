import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'WabSaver', href: '/wabsaver' },
    { name: 'Links', href: '/links' },
    { name: 'URLs', href: '/urls' },
    { name: 'TodoList', href: '/todolist' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-[0_10px_40px_-15px_rgba(126,34,206,0.2)] border-b border-purple-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* 3D Logo Section */}
          <div className="flex-shrink-0 flex items-center group perspective-1000">
            <Link to="/" className="text-2xl md:text-3xl font-black text-purple-700 tracking-tighter cursor-pointer 
                           transition-all duration-500 group-hover:[transform:rotateX(10deg)_rotateY(-10deg)_translateZ(30px)]
                           drop-shadow-[0_5px_10px_rgba(126,34,206,0.3)] hover:drop-shadow-[0_15px_20px_rgba(126,34,206,0.4)]">
              Wab-saver
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-1 items-center perspective-1000">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`relative px-4 py-2 font-bold transition-all duration-300 rounded-xl
                           hover:bg-purple-50 hover:[transform:translateZ(20px)_rotateX(5deg)]
                           ${isActive(link.href)
                    ? 'text-purple-600 bg-purple-50/50 shadow-inner'
                    : 'text-gray-700 hover:text-purple-600'}`}
              >
                {link.name}
                {isActive(link.href) && (
                  <span className="absolute bottom-1 left-4 right-4 h-1 bg-purple-600 rounded-full shadow-[0_2px_10px_rgba(126,34,206,0.5)]"></span>
                )}
              </Link>
            ))}

            {/* Auth Buttons */}
            <div className="ml-6 flex items-center">
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="px-8 py-2.5 bg-gradient-to-br from-purple-600 to-purple-800 text-white font-black rounded-2xl
                             shadow-[0_8px_0_rgb(88,28,135)] hover:shadow-[0_4px_0_rgb(88,28,135)]
                             hover:translate-y-[4px] active:shadow-none active:translate-y-[8px]
                             transition-all duration-150 transform hover:scale-105">
                    Login
                  </button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <UserButton appearance={{ elements: { userButtonAvatarBox: 'w-10 h-10' } }} />
              </SignedIn>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-purple-700 p-3 focus:outline-none hover:bg-purple-50 rounded-2xl transition-colors shadow-sm active:scale-90"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu with 3D Slide Effect */}
      <div className={`md:hidden bg-white border-t border-purple-100 transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[600px] opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-10'}`}>
        <div className="px-6 pt-4 pb-8 space-y-3 perspective-1000">
          {navLinks.map((link, index) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsOpen(false)}
              style={{ transitionDelay: `${index * 50}ms` }}
              className={`block py-4 px-6 font-black text-lg rounded-2xl transition-all duration-300
                         ${isActive(link.href)
                  ? 'bg-purple-600 text-white shadow-lg translate-x-2'
                  : 'text-purple-900 hover:bg-purple-50 hover:translate-x-2'}`}
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Auth Button */}
          <div className="mt-6">
            <SignedOut>
              <SignInButton mode="modal">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full py-5 px-6 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-black rounded-[2rem] text-center text-xl
                             shadow-[0_10px_20px_-5px_rgba(126,34,206,0.4)] active:scale-95 transition-all"
                >
                  Login
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <div className="flex justify-center py-4">
                <UserButton appearance={{ elements: { userButtonAvatarBox: 'w-12 h-12' } }} />
              </div>
            </SignedIn>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
