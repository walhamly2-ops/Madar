import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

      <h2>تواصل معنا</h2>

      <p className="contact-subtitle">
        لديك سؤال أو اقتراح؟ يسعدنا التواصل معك.
      </p>

      <div className="contact-grid">

        <div className="contact-card">
          <div className="contact-icon">📧</div>
          <h3>البريد الإلكتروني</h3>
          <p>support@madar.sa</p>
        </div>

        <div className="contact-card">
          <div className="contact-icon">💼</div>
          <h3>LinkedIn</h3>
          <p>Madar</p>
        </div>

        <div className="contact-card">
          <div className="contact-icon">𝕏</div>
          <h3>X</h3>
          <p>@MadarAI</p>
        </div>

      </div>

      <button className="contact-btn">
        أرسل لنا رسالة
      </button>

    </section>
  );
}

export default Contact;