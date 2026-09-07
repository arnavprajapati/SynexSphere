import { Menu, X, LayoutDashboard } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, getDashboardPath } from '../../context/AuthContext';

const navLinks = [
  { label: 'Home', href: '/#' },
  { label: 'About', href: '/#about' },
  { label: 'How it Works', href: '/#how-it-works' },
  { label: 'Universities', href: '/#universities' },
  { label: 'Dashboard', href: '/#dashboard' },
];

const Navbar = () => {
  const { user, isAuth } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dashboardPath = user?.role ? getDashboardPath(user.role) : '/signup';

  return (
    <nav className={`sticky top-0 z-50 bg-white border-b border-gray-200/80 transition-all duration-200 ${scrolled ? 'shadow-sm' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-1 select-none">
          <img
            src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788554334/synexsphere_nzhky9.png"
            alt="SYNEXSPHERE"
            className="h-14 w-auto object-contain"
          />
          <div className="flex flex-col justify-center">
            <span className="font-extrabold tracking-tight leading-tight text-[19px]">
              <span className="text-[#1A3A6B]">SYNEX</span>
              <span className="text-[#FF6B00]">SPHERE</span>
            </span>
            <div className="flex items-center gap-1">
              <span className="block h-px w-3 bg-[#1A3A6B] shrink-0"></span>
              <span className="text-[7.6px] text-[#1A3A6B] font-medium 
                      tracking-[0.03em] whitespace-nowrap">
                Societal Innovation Platform
              </span>
              <span className="block h-px w-3 bg-[#1A3A6B] shrink-0"></span>
            </div>
          </div>
        </Link>
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-700 hover:text-gov-blue transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {isAuth && user?.role ? (
            <Link
              to={dashboardPath}
              className="px-4 py-1.5 text-sm font-semibold text-gov-blue border border-gov-blue/40 bg-[#1A3A6B]/5 rounded-lg hover:bg-gov-blue hover:text-white transition-colors cursor-pointer text-center flex items-center gap-1.5"
            >
              <LayoutDashboard size={14} />
              <span>{user.role.charAt(0).toUpperCase() + user.role.slice(1)} Dashboard</span>
            </Link>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1.5 text-sm font-semibold text-gov-blue border border-gov-blue/30 rounded-lg hover:bg-gov-blue hover:text-white transition-colors cursor-pointer text-center"
            >
              Login
            </Link>
          )}

          <Link
            to={isAuth && user?.role ? dashboardPath : '/signup'}
            className="px-4 py-1.5 text-sm font-semibold text-white bg-saffron hover:bg-saffron-hover rounded-lg shadow-sm transition-colors cursor-pointer text-center"
          >
            {isAuth ? 'Go to Workspace' : 'Submit Challenge'}
          </Link>
        </div>

        <button className="lg:hidden p-2 text-gray-700 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 shadow-lg">
          <div className="flex flex-col gap-2">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-sm font-medium text-gray-700 hover:text-gov-blue"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2 mt-4 pt-3 border-t border-gray-100">
            {isAuth && user?.role ? (
              <Link
                to={dashboardPath}
                onClick={() => setIsOpen(false)}
                className="w-full py-2 text-sm font-semibold text-gov-blue border border-gov-blue bg-[#1A3A6B]/5 rounded-lg text-center flex items-center justify-center gap-1.5"
              >
                <LayoutDashboard size={15} />
                <span>My Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full py-2 text-sm font-semibold text-gov-blue border border-gov-blue rounded-lg text-center"
              >
                Login
              </Link>
            )}

            <Link
              to={isAuth && user?.role ? dashboardPath : '/signup'}
              onClick={() => setIsOpen(false)}
              className="w-full py-2 text-sm font-semibold text-white bg-saffron rounded-lg text-center"
            >
              {isAuth ? 'Go to Workspace' : 'Submit Challenge'}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
