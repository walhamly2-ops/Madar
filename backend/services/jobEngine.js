const axios = require("axios");

async function getJobs() {
  try {
    console.log("🚀 بدأ الاتصال بـ RapidAPI...");

    const response = await axios.get(
      "https://jsearch.p.rapidapi.com/search-v2",
      {
        params: {
          query: "Data Analyst Saudi Arabia",
          num_pages: "1",
          country: "sa",
          date_posted: "all",
        },
        headers: {
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
          "x-rapidapi-host": "jsearch.p.rapidapi.com",
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ تم الاتصال بنجاح");

    const jobs = response.data?.data?.jobs || [];

    return jobs.map((job) => ({
      id: job.job_id,
      title: job.job_title,
      company: job.employer_name,
      city: job.job_city || job.job_location,
      type: job.job_employment_type,
      description: job.job_description,
      applyLink: job.job_apply_link,
    }));

  } catch (error) {
    console.log("===== RapidAPI ERROR =====");

    if (error.response) {
      console.log(error.response.status);
      console.log(JSON.stringify(error.response.data, null, 2));
    } else {
      console.log(error.message);
    }

    return [];
  }
}

module.exports = {
  getJobs,
};