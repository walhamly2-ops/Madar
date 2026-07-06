import "./ForgotPassword.css";
import { Link } from "react-router-dom";

function ForgotPassword() {
  return (
    <section className="forgot-password">

      <div className="forgot-card">

        <h1>استعادة كلمة المرور</h1>

        <p className="forgot-subtitle">
          أدخل بريدك الإلكتروني وسنرسل لك رابطًا لإعادة تعيين كلمة المرور.
        </p>

        <form>

          <input
            type="email"
            placeholder="البريد الإلكتروني"
          />

          <button type="submit">
            إرسال رابط الاستعادة
          </button>

        </form>

        <div className="back-login">
          <Link to="/login">
            العودة إلى تسجيل الدخول
          </Link>
        </div>

      </div>

    </section>
  );
}

export default ForgotPassword;