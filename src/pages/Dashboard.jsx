import "./Dashboard.css";
import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { getResume } from "../services/getResume";
import { getJobs } from "../services/jobs";

import ResumeCard from "../components/ResumeCard";
import ResumeAnalysis from "../components/ResumeAnalysis";

function Dashboard() {
  const { user } = useAuth();

  const [atsScore, setAtsScore] = useState(0);
  const [jobsCount, setJobsCount] = useState(0);

  useEffect(() => {
    async function loadResume() {
      if (!user) return;

      try {
        const resume = await getResume(user.uid);

        if (
          resume?.atsScore !== null &&
          resume?.atsScore !== undefined
        ) {
          setAtsScore(resume.atsScore);
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadResume();
  }, [user]);

  useEffect(() => {
    async function loadJobs() {
      const jobs = await getJobs();
      setJobsCount(jobs.length);
    }

    loadJobs();
  }, []);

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
          <h2>{jobsCount}</h2>
          <p>الوظائف المناسبة</p>
        </div>

        <div className="card">
          <h2>0</h2>
          <p>طلبات التقديم</p>
        </div>

        <div className="card">
          <h2>{atsScore}%</h2>
          <p>درجة التوافق</p>
        </div>
      </div>

      <ResumeCard />

      <ResumeAnalysis
        setAtsScore={setAtsScore}
      />
    </DashboardLayout>
  );
}

export default Dashboard;