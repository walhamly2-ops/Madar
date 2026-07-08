const API_URL = "http://localhost:5000/api/jobs";

export async function getJobs() {
  try {
    const response = await fetch(API_URL);

    const data = await response.json();

    return data.jobs || [];

  } catch (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }
}