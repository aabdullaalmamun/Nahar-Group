import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
      : `${scrolled ? "text-gray-800" : "text-gray-800"} hover:text-blue-800`;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50  ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6  ">
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <NavLink to="/">
            <img
            src="/Nahar group logo(transparent).png"
            alt="Nahar Group Logo"
            className="h-15 w-auto"
          />
          </NavLink>
        </div>
       
        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          {/* DROPDOWN */}
          <div className="relative">
            <div className="relative group">
              <button className="hover:text-blue-500">Sister Concerns</button>

              <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <div className="bg-white shadow-xl rounded w-64 p-4 space-y-2">
                  <Link
                    to="/company/greencityhospital"
                    className="block hover:text-blue-500"
                  >
                    Green City Hospital
                  </Link>

                  <Link
                    to="/company/naharspecializedhospital"
                    className="block hover:text-blue-500"
                  >
                    Nahar Specialized Hospital
                  </Link>

                  <Link
                    to="/company/dohajarihospital"
                    className="block hover:text-blue-500"
                  >
                    Dohajari Hospital
                  </Link>

                  <Link
                    to="/company/naharbuilders"
                    className="block hover:text-blue-500"
                  >
                    Nahar Builders
                  </Link>

                  <Link
                    to="/company/naharfoods"
                    className="block hover:text-blue-500"
                  >
                    Nahar Foods
                  </Link>

                  <Link
                    to="/company/naharpark"
                    className="block hover:text-blue-500"
                  >
                    Nahar park & Resort
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </div>

        {/* MOBILE ICON */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-6 space-y-4">
          <Link to="/" className="block">
            Home
          </Link>
          <Link to="/about" className="block">
            About
          </Link>
          
          <div>
            <button
              onClick={() => setMobileDropdown(!mobileDropdown)}
              className="block w-full text-left"
            >
              Sister Concerns
            </button>

            {mobileDropdown && (
              <div className="ml-4 mt-2 space-y-2 text-sm text-gray-600">
                <Link to="/company/greencityhospital" className="block">
                  Green City Hospital
                </Link>

                <Link to="/company/naharspecializedhospital" className="block">
                  Nahar Specialized Hospital
                </Link>

                <Link to="/company/dohajarihospital" className="block">
                  Dohajari Hospital
                </Link>

                <Link to="/company/naharbuilders" className="block">
                  Nahar Builders
                </Link>

                <Link to="/company/naharfoods" className="block">
                  Nahar Foods
                </Link>

                <Link to="/company/naharpark" className="block">
                  Nahar Park & Resort
                </Link>
              </div>
            )}
          </div>
          <Link to="/contact" className="block">
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
