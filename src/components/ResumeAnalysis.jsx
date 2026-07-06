import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getResume } from "../services/getResume";
import { analyzeResume } from "../services/analyzeResume";

function ResumeAnalysis() {

  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState("");

  async function handleAnalyze() {

    try {

      setLoading(true);

      const resume = await getResume(user.uid);

      if (!resume) {
        alert("قم برفع السيرة الذاتية أولاً");
        return;
      }

      if (!resume.text) {
        alert("أعد رفع السيرة الذاتية مرة واحدة لحفظ النص.");
        return;
      }

      const result = await analyzeResume(resume.text);

      if (!result.success) {
        alert(result.message);
        return;
      }

      setAnalysis(result.analysis);

    } catch (error) {

      console.error(error);

      alert("حدث خطأ أثناء التحليل");

    } finally {

      setLoading(false);

    }

  }

  return (

    <div className="resume-card">

      <h2>🤖 تحليل السيرة الذاتية</h2>

      <button
        className="upload-btn"
        onClick={handleAnalyze}
        disabled={loading}
      >

        {loading ? "جارٍ التحليل..." : "تحليل السيرة"}

      </button>

      {analysis && (

        <div
          style={{
            marginTop: 20,
            whiteSpace: "pre-wrap",
            lineHeight: 1.8,
          }}
        >
          {analysis}
        </div>

      )}

    </div>

  );

}

export default ResumeAnalysis;