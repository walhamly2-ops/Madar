import "./Topbar.css";
import { useAuth } from "../context/AuthContext";

function Topbar() {

  const { user } = useAuth();

  const fullName = user?.displayName || "";
  const firstLetter =
    fullName.length > 0 ? fullName.charAt(0).toUpperCase() : "";

  return (
    <header className="topbar">

      <div className="topbar-right">
        <h2>مدارك الوظيفي</h2>
      </div>

      <div className="topbar-left">

        <input
          type="text"
          placeholder="ابحث..."
        />

        <div className="profile">

          <div className="avatar">
            {firstLetter}
          </div>

          <span>{fullName}</span>

        </div>

      </div>

    </header>
  );
}

export default Topbar;