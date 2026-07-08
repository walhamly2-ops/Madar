const express = require("express");

const router = express.Router();

const { getJobs } = require("../services/jobEngine");

router.get("/", async (req, res) => {
  try {
    const jobs = await getJobs();

    res.json({
      success: true,
      jobs,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "حدث خطأ أثناء جلب الوظائف",
    });
  }
});

module.exports = router;