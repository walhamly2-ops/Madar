import "./ResumeCard.css";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { uploadResume } from "../services/cloudinary";
import { saveResume } from "../services/firestore";
import { getResume } from "../services/getResume";
import { extractPdfText } from "../services/pdf";

function ResumeCard() {

  const { user } = useAuth();

  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {

    async function loadResume() {

      if (!user) return;

      try {

        const resume = await getResume(user.uid);

        if (resume) {
          setFileName(resume.fileName);
        }

      } catch (error) {

        console.error(error);

      }

    }

    loadResume();

  }, [user]);

  const handleClick = () => {

    fileInputRef.current.click();

  };

  const handleFileChange = async (e) => {

    const file = e.target.files[0];

    if (!file || !user) return;

    try {

      setLoading(true);

      // استخراج النص من PDF
      const resumeText = await extractPdfText(file);

      // رفع الملف إلى Cloudinary
      const fileURL = await uploadResume(file);

      // حفظ البيانات في Firestore
      await saveResume(
        user.uid,
        file.name,
        fileURL,
        resumeText
      );

      setFileName(file.name);

      alert("✅ تم رفع السيرة الذاتية بنجاح");

    } catch (error) {

      console.error(error);

      alert("❌ حدث خطأ أثناء رفع السيرة الذاتية");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="resume-card">

      <h2>📄 السيرة الذاتية</h2>

      {fileName ? (

        <>
          <p className="resume-text">
            ✅ {fileName}
          </p>

          <button
            className="upload-btn"
            onClick={handleClick}
            disabled={loading}
          >
            {loading ? "جارٍ الرفع..." : "استبدال السيرة الذاتية"}
          </button>
        </>

      ) : (

        <>
          <p className="resume-text">
            لم يتم رفع أي سيرة ذاتية بعد.
          </p>

          <button
            className="upload-btn"
            onClick={handleClick}
            disabled={loading}
          >
            {loading ? "جارٍ الرفع..." : "رفع السيرة الذاتية"}
          </button>
        </>

      )}

      <input
        type="file"
        accept=".pdf"
        ref={fileInputRef}
        onChange={handleFileChange}
        hidden
      />

      <span className="resume-note">
        الصيغة المدعومة: PDF
      </span>

    </div>

  );

}

export default ResumeCard;