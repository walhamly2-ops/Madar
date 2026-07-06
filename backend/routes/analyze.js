const express = require("express");
const OpenAI = require("openai");
require("dotenv").config();

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/", async (req, res) => {
  try {

    const { resumeText } = req.body;

    if (!resumeText) {
      return res.status(400).json({
        success: false,
        message: "Resume text is required",
      });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "أنت خبير احترافي في تحليل السير الذاتية وتحسينها لتتوافق مع أنظمة ATS.",
        },
        {
          role: "user",
          content: `
حلل السيرة الذاتية التالية.

أعطني:

1- نسبة ATS من 100.
2- نقاط القوة.
3- نقاط الضعف.
4- المهارات الناقصة.
5- اقتراحات التحسين.

السيرة:

${resumeText}
`,
        },
      ],
    });

    res.json({
      success: true,
      analysis: completion.choices[0].message.content,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});

module.exports = router;