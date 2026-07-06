import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">مدار</h2>

      <div className="nav-links">
        <a href="#why-madar">لماذا مدار؟</a>

        <a href="#how-it-works">كيف يعمل؟</a>

        <a href="#faq">الأسئلة الشائعة</a>

        <a href="#contact">تواصل معنا</a>

        <Link to="/login">
          تسجيل الدخول
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;