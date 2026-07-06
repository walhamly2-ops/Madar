import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-brand">
          مدار...
        </span>

        <h1>
          وظيفتك أقرب من أي وقت مضى
        </h1>

        <p>
          نبحث عن الفرص المناسبة لك، وننشئ سيرتك الذاتية، وخطابات التقديم،
          ونحلل مسيرتك المهنية باستخدام الذكاء الاصطناعي.
        </p>

        <div className="hero-actions">

          <Link to="/signup" className="primary-btn">
            إنشاء حساب مجانًا
          </Link>

        </div>

      </div>

      <div className="hero-preview">

        <div className="dashboard">

          <div className="dashboard-header">
            <h3>📊 لوحة مدار</h3>
          </div>

          <div className="card">
            <strong>🎯 وظائف مناسبة</strong>
            <p>وجدنا 12 وظيفة متوافقة مع ملفك.</p>
          </div>

          <div className="card">
            <strong>📄 السيرة الذاتية</strong>
            <p>جاهزة بنسبة 96%</p>
          </div>

          <div className="card">
            <strong>🤖 الذكاء الاصطناعي</strong>
            <p>تم إنشاء خطاب تقديم احترافي.</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;