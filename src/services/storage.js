import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase/firebase";

export async function uploadResume(uid, file) {

  const storageRef = ref(
    storage,
    `users/${uid}/resume/${file.name}`
  );

  await uploadBytes(storageRef, file);

  const downloadURL = await getDownloadURL(storageRef);

  return downloadURL;

}