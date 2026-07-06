import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("تم تسجيل الدخول بنجاح 🎉");

      navigate("/dashboard");

    } catch (error) {

      switch (error.code) {

        case "auth/invalid-credential":
          alert("البريد الإلكتروني أو كلمة المرور غير صحيحة");
          break;

        case "auth/user-not-found":
          alert("لا يوجد حساب بهذا البريد");
          break;

        case "auth/wrong-password":
          alert("كلمة المرور غير صحيحة");
          break;

        case "auth/invalid-email":
          alert("البريد الإلكتروني غير صالح");
          break;

        default:
          alert(error.message);

      }

    }

  };

  return (

    <section className="login">

      <div className="login-card">

        <h1>تسجيل الدخول</h1>

        <p className="login-subtitle">
          سجل دخولك للمتابعة إلى منصة مدار.
        </p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="forgot-link">

            <Link to="/forgot-password">
              نسيت كلمة المرور؟
            </Link>

          </div>

          <button type="submit">
            تسجيل الدخول
          </button>

        </form>

        <div className="signup-link">

          ليس لديك حساب؟

          <Link to="/signup">
            إنشاء حساب
          </Link>

        </div>

      </div>

    </section>

  );

}

export default Login;