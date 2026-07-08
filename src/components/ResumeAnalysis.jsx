import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../context/AuthContext";
import { getResume } from "../services/getResume";
import { analyzeResume } from "../services/analyzeResume";
import { saveResumeAnalysis } from "../services/firestore";

function ResumeAnalysis({ setAtsScore }) {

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

      let report = result.analysis;

      let score = 0;

      const match = report.match(/^ATS_SCORE:\s*(\d+)/);

      if (match) {

        score = Number(match[1]);

        setAtsScore(score);

        report = report.replace(/^ATS_SCORE:\s*\d+\s*/, "");

      }

      setAnalysis(report);

      await saveResumeAnalysis(
        user.uid,
        score,
        report
      );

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
            marginTop: "20px",
            padding: "20px",
            background: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,.08)",
            direction: "rtl",
            textAlign: "right",
            lineHeight: "2"
          }}
        >

          <ReactMarkdown>
            {analysis}
          </ReactMarkdown>

        </div>

      )}

    </div>

  );

}

export default ResumeAnalysis;