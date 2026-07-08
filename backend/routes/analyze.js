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
          content: `
أنت خبير عالمي في تحليل السير الذاتية وتحسينها لتتوافق مع أنظمة ATS.

أجب دائماً باللغة العربية.

في أول سطر من الرد اكتب بالشكل التالي فقط:

ATS_SCORE: XX

بحيث يكون XX رقماً فقط من 0 إلى 100.

ثم اترك سطراً فارغاً.

بعد ذلك أكمل التقرير بصيغة Markdown بهذا الترتيب:

# 🤖 تحليل السيرة الذاتية

## 🎯 نسبة ATS
اذكر النسبة مع شرح مختصر لسببها.

## ✅ نقاط القوة
- نقطة
- نقطة
- نقطة

## ⚠️ نقاط الضعف
- نقطة
- نقطة
- نقطة

## 📚 المهارات الناقصة
- مهارة
- مهارة
- مهارة

## 🚀 اقتراحات التحسين
- اقتراح
- اقتراح
- اقتراح

كن دقيقاً ومهنياً ولا تضف أي مقدمة أو خاتمة خارج هذا التنسيق.
          `,
        },
        {
          role: "user",
          content: resumeText,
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