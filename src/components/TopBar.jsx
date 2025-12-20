import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import logo from "../assets/logo.svg";

const TopBar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

    const controlNavbar = useCallback(() => {
      if (menuOpen) return;

    const currentScrollY = window.scrollY;
    setShow(currentScrollY < lastScrollY);
    setLastScrollY(currentScrollY);
  }, [lastScrollY, menuOpen]);

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar, { passive: true });
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [controlNavbar]);

  // إغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  return (
    <>
      {/* Header */}
      <AnimatePresence>
        {show && (
          <motion.header
            className="top-bar"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <div className="logo">
              <img src={logo} alt="EzSouq Logo" />
            </div>

            <nav className="nav-links">
              <a
                href="https://ezsouq.store/contact-us"
                target="_blank"
                rel="noopener noreferrer"
              >
                تواصل معنا
              </a>
              <a href="/">صفحة التحميل</a>
              <a
                href="https://ezsouq.store"
                target="_blank"
                rel="noopener noreferrer"
              >
                الصفحة الرئيسية
              </a>
            </nav>

            <button
              className="menu-icon"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <HiMenu size={28} />
            </button>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.aside
            className="mobile-menu"
            ref={menuRef} // إضافة المرجع هنا
            initial={{ x: 250, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 250, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <button
              className="close-icon"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <HiX size={30} />
            </button>

            <a
              href="https://ezsouq.store/contact-us"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              تواصل معنا
            </a>

            <a href="/" onClick={() => setMenuOpen(false)}>
              صفحة التحميل
            </a>

            <a
              href="https://ezsouq.store"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              الصفحة الرئيسية
            </a>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default TopBar;
