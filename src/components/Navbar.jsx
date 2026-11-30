import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const handleSearch = (event) => {
    event.preventDefault();
    if (!search.trim()) return;
    navigate(`/cars?search=${encodeURIComponent(search.trim())}`);
    setSearch("");
    setSearchOpen(false);
    closeMenu();
  };

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        VELTRIX<span>.</span>
      </Link>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/cars" onClick={closeMenu}>Collection</NavLink>
        <a href="/#about" onClick={closeMenu}>Heritage</a>
        <a href="/#contact" onClick={closeMenu}>Concierge</a>
        <NavLink to="/wishlist" className="mobile-only-link" onClick={closeMenu}>
          Wishlist ({wishlist.length})
        </NavLink>
        <NavLink to="/cart" className="mobile-only-link" onClick={closeMenu}>
          Cart ({cartCount})
        </NavLink>
        {user ? (
          <button className="mobile-auth-button" onClick={() => { logout(); closeMenu(); }}>
            Sign Out
          </button>
        ) : (
          <Link className="mobile-auth-button" to="/login" onClick={closeMenu}>
            Sign In
          </Link>
        )}
      </nav>

      <div className="nav-actions">
        <button
          className={`icon-btn ${searchOpen ? "active" : ""}`}
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Open search"
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
        </button>

        <Link to="/wishlist" className="icon-btn desktop-icon" aria-label="Wishlist">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 21s-7-4.5-9.5-9C.6 8.6 2.5 5 6 5c2.1 0 3.7 1.1 4.6 2.5C11.5 6.1 13.1 5 15.2 5c3.5 0 5.4 3.6 3.5 7-2.5 4.5-6.7 9-6.7 9z" />
          </svg>
          {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
        </Link>

        <Link to="/cart" className="icon-btn desktop-icon" aria-label="Cart">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 6h15l-1.5 9h-12z" />
            <path d="M6 6L5 3H2" />
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
          </svg>
          {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
        </Link>

        {user ? (
          <button className="nav-login" onClick={logout}>Sign Out</button>
        ) : (
          <Link to="/login" className="nav-login">Sign In</Link>
        )}
      </div>

      {searchOpen && (
        <form className="navbar-search-form" onSubmit={handleSearch}>
          <input
            autoFocus
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search Porsche, Ferrari, SUV..."
          />
          <button type="submit">Search</button>
        </form>
      )}
    </header>
  );
}
