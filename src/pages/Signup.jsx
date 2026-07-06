import "./Signup.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase";

function Signup() {

  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accepted, setAccepted] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!accepted) {
      alert("يجب الموافقة على الشروط والأحكام");
      return;
    }

    if (password !== confirmPassword) {
      alert("كلمتا المرور غير متطابقتين");
      return;
    }

    try {

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
        displayName: fullName,
      });

      alert("تم إنشاء الحساب بنجاح 🎉");

      navigate("/dashboard");

    } catch (error) {

      switch (error.code) {

        case "auth/email-already-in-use":
          alert("هذا البريد مستخدم مسبقًا");
          break;

        case "auth/invalid-email":
          alert("البريد الإلكتروني غير صحيح");
          break;

        case "auth/weak-password":
          alert("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
          break;

        default:
          alert(error.message);

      }

    }

  };

  return (
    <section className="signup">

      <div className="signup-card">

        <h1>إنشاء حساب</h1>

        <p className="signup-subtitle">
          ابدأ رحلتك المهنية مع مدار مجانًا.
        </p>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            placeholder="الاسم الكامل"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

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

          <input
            type="password"
            placeholder="تأكيد كلمة المرور"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <label className="terms">

            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />

            <span>
              أوافق على الشروط والأحكام
            </span>

          </label>

          <button type="submit">
            إنشاء حساب
          </button>

        </form>

        <div className="login-link">

          لديك حساب بالفعل؟

          <Link to="/login">
            تسجيل الدخول
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Signup;