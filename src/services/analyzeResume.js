export async function analyzeResume(resumeText) {

  const response = await fetch(
    "http://localhost:5000/api/analyze",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        resumeText,
      }),
    }
  );

  return await response.json();

}