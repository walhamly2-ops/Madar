import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export async function saveResume(
  userId,
  fileName,
  fileURL,
  text
) {
  try {

    await setDoc(
      doc(db, "users", userId),
      {
        resume: {
          fileName,
          fileURL,
          text,
          uploadedAt: new Date().toISOString(),

          atsScore: null,
          analysis: null,
          lastAnalysisAt: null,

          status: "uploaded"
        }
      },
      { merge: true }
    );

  } catch (error) {

    console.error("Error saving resume:", error);
    throw error;

  }
}

export async function saveResumeAnalysis(
  userId,
  atsScore,
  analysis
) {
  try {

    await setDoc(
      doc(db, "users", userId),
      {
        resume: {
          atsScore,
          analysis,
          lastAnalysisAt: new Date().toISOString()
        }
      },
      { merge: true }
    );

  } catch (error) {

    console.error("Error saving analysis:", error);
    throw error;

  }
}