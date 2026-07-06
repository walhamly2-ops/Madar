import "./Dashboard.css";
import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import ResumeCard from "../components/ResumeCard";
import ResumeAnalysis from "../components/ResumeAnalysis";


function Dashboard() {

  const { user } = useAuth();

  

  return (

    <DashboardLayout>

      <h1 className="dashboard-title">
        مرحبًا، {user?.displayName} 👋
      </h1>

      <p className="dashboard-subtitle">
        نتمنى لك يومًا مليئًا بالفرص الجديدة. تابع وظائفك، وراقب تقدم سيرتك الذاتية، وأدر جميع طلبات التقديم من مكان واحد.
      </p>

      <div className="dashboard-cards">

        <div className="card">
          <h2>0</h2>
          <p>الوظائف المناسبة</p>
        </div>

        <div className="card">
          <h2>0</h2>
          <p>طلبات التقديم</p>
        </div>

        <div className="card">
          <h2>0%</h2>
          <p>تحليل السيرة الذاتية</p>
        </div>

      </div>

      <ResumeCard />

      <ResumeAnalysis />

     
    </DashboardLayout>

  );

}

export default Dashboard;