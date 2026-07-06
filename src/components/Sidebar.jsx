import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>مدار</h2>
      </div>

      <nav>

        <a href="#">🏠 الرئيسية</a>

        <a href="#">📄 سيرتي الذاتية</a>

        <a href="#">💼 الوظائف</a>

        <a href="#">🤖 تحليل السيرة</a>

        <a href="#">📬 طلبات التقديم</a>

        <a href="#">⚙️ الإعدادات</a>

      </nav>

    </aside>
  );
}

export default Sidebar;