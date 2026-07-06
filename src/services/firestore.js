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
          analysis: 0,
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