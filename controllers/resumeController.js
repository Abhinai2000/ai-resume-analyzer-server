import { extractText } from "../utils/extractText.js";
import { analyzeResume } from "../services/aiAnalyzer.js";

export const uploadAndAnalyze = async (req, res) => {
  try {
    const file = req.file;
    const { jobDesc } = req.body;

    if (!file) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    const resumeText = await extractText(file);

    const analysis = await analyzeResume(resumeText, jobDesc);

    res.json({
      message: "Resume analyzed successfully",
      analysis
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Resume analysis failed" });
  }
};
