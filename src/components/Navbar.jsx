import "./Navbar.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <h2 className="logo">مدار</h2>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={30} /> : <Menu size={30} />}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>

        <a
          href="#why-madar"
          onClick={() => setMenuOpen(false)}
        >
          لماذا مدار؟
        </a>

        <a
          href="#how-it-works"
          onClick={() => setMenuOpen(false)}
        >
          كيف يعمل؟
        </a>

        <a
          href="#faq"
          onClick={() => setMenuOpen(false)}
        >
          الأسئلة الشائعة
        </a>

        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          تواصل معنا
        </a>

        <Link
          to="/login"
          onClick={() => setMenuOpen(false)}
        >
          تسجيل الدخول
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;