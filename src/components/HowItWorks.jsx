import "./HowItWorks.css";

function HowItWorks() {
  return (
    <section id="how-it-works" className="how">

      <h2>كيف يعمل مدار؟</h2>

      <p className="how-subtitle">
        أربع خطوات فقط، والباقي ينجزه الذكاء الاصطناعي.
      </p>

      <div className="steps">

        <div className="step">
          <div className="circle">1</div>
          <h3>أنشئ حسابك</h3>
          <p>سجل بياناتك في أقل من دقيقة.</p>
        </div>

        <div className="line"></div>

        <div className="step">
          <div className="circle">2</div>
          <h3>ارفع سيرتك الذاتية</h3>
          <p>أو أنشئ واحدة جديدة داخل مدار.</p>
        </div>

        <div className="line"></div>

        <div className="step">
          <div className="circle">3</div>
          <h3>دع الذكاء الاصطناعي يعمل</h3>
          <p>تحليل السيرة، تحسينها، وإنشاء خطاب التقديم.</p>
        </div>

        <div className="line"></div>

        <div className="step">
          <div className="circle">4</div>
          <h3>ابدأ التقديم</h3>
          <p>قدّم على الوظائف المناسبة بضغطة زر.</p>
        </div>

      </div>

    </section>
  );
}

export default HowItWorks;