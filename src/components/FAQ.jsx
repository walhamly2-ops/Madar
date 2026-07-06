import "./FAQ.css";
import { useState } from "react";

function FAQ() {
  const [open, setOpen] = useState(0);

  const questions = [
    {
      question: "هل استخدام مدار مجاني؟",
      answer:
        "يمكنك إنشاء حساب واستخدام الميزات الأساسية مجانًا، مع توفر خطط متقدمة مستقبلًا."
    },
    {
      question: "هل يستطيع مدار إنشاء سيرة ذاتية؟",
      answer:
        "نعم، يمكنك إنشاء سيرة ذاتية جديدة أو رفع سيرتك الحالية ليقوم مدار بتحليلها وتحسينها."
    },
    {
      question: "هل يعدل مدار سيرتي لكل وظيفة؟",
      answer:
        "نعم، يقوم مدار بتخصيص سيرتك الذاتية تلقائيًا لكل وظيفة مع الحفاظ على النسخة الأصلية دون تغيير."
    },
    {
      question: "هل ينشئ مدار خطاب تقديم؟",
      answer:
        "نعم، ينشئ خطاب تقديم احترافي ومتوافق مع الوظيفة التي تتقدم إليها."
    },
    {
      question: "هل بياناتي آمنة؟",
      answer:
        "نلتزم بحماية بياناتك وعدم مشاركتها مع أي جهة دون موافقتك."
    }
  ];

  return (
    <section id="faq" className="faq">

      <h2>الأسئلة الشائعة</h2>

      <p className="faq-subtitle">
        كل ما تحتاج معرفته قبل البدء باستخدام مدار.
      </p>

      <div className="faq-list">

        {questions.map((item, index) => (

          <div className="faq-item" key={index}>

            <button
              className="faq-question"
              onClick={() => setOpen(open === index ? -1 : index)}
            >
              <span>{item.question}</span>
              <span>{open === index ? "−" : "+"}</span>
            </button>

            {open === index && (
              <div className="faq-answer">
                {item.answer}
              </div>
            )}

          </div>

        ))}

      </div>

    </section>
  );
}

export default FAQ;