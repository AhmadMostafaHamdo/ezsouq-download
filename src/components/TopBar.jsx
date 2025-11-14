import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import logo from "../assets/logo.svg";

const TopBar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const controlNavbar = () => {
    if (!menuOpen) {
      if (window.scrollY > lastScrollY) {
        setShow(false);
      } else {
        setShow(true);
      }
      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY, menuOpen]);

  return (
    <>
      {/* الهيدر */}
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
              <img src={logo} alt="Logo" />
            </div>

            <nav className="nav-links">
              <a href="https://ezsouq.store/contact-us" target="_blank">
                تواصل معنا
              </a>
              <a href="/">صفحة التحميل</a>
              <a href="https://ezsouq.store" target="_blank">
                الصفحة الرئيسية
              </a>
            </nav>

            <div
              className="menu-icon"
              style={{ color: "white" }}
              onClick={() => setMenuOpen(true)}
            >
              <HiMenu size={28} />
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* القائمة المنفصلة (لا تختفي بالسكرول) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 200, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="close-icon" onClick={() => setMenuOpen(false)}>
              <HiX size={30} />
            </div>

            <a
              href="https://ezsouq.store/contact-us"
              target="_blank"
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
              onClick={() => setMenuOpen(false)}
            >
              الصفحة الرئيسية
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default TopBar;
