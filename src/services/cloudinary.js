const CLOUD_NAME = "t6dib3ou";
const UPLOAD_PRESET = "Madar-waleed";

export async function uploadResume(file) {

  const formData = new FormData();

  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/raw/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("فشل رفع الملف");
  }

  const data = await response.json();

  return data.secure_url;
}