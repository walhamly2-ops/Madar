import "./WhyMadar.css";

function WhyMadar() {
  return (
    <section id="why-madar" className="why-madar">

      <h2>لماذا مدار؟</h2>

      <p className="why-subtitle">
        لأن الحصول على وظيفة يجب أن يكون أسهل وأذكى.
      </p>

      <div className="why-grid">

        <div className="why-card">
          <div className="icon">🤖</div>
          <h3>ذكاء اصطناعي</h3>
          <p>يحلل سيرتك الذاتية ويقترح أفضل التحسينات.</p>
        </div>

        <div className="why-card">
          <div className="icon">🎯</div>
          <h3>وظائف مناسبة</h3>
          <p>يعرض الوظائف الأقرب لمؤهلاتك وخبراتك.</p>
        </div>

        <div className="why-card">
          <div className="icon">📄</div>
          <h3>سيرة ذاتية احترافية</h3>
          <p>إنشاء وتخصيص سيرتك لكل وظيفة تلقائياً.</p>
        </div>

        <div className="why-card">
          <div className="icon">✍️</div>
          <h3>خطاب تقديم</h3>
          <p>إنشاء خطاب تقديم احترافي خلال ثوانٍ.</p>
        </div>

        <div className="why-card">
          <div className="icon">📊</div>
          <h3>تحليل القبول</h3>
          <p>اعرف فرص قبولك وما الذي يحتاج تحسين.</p>
        </div>

        <div className="why-card">
          <div className="icon">⚡</div>
          <h3>تقديم أسرع</h3>
          <p>وفّر وقتك وجهدك في البحث والتقديم.</p>
        </div>

      </div>

    </section>
  );
}

export default WhyMadar;