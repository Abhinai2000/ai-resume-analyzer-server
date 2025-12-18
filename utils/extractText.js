import { createRequire } from "module";
import mammoth from "mammoth";

const require = createRequire(import.meta.url);

// ✅ Stable CommonJS pdf-parse
const pdfParse = require("pdf-parse");

export const extractText = async (file) => {
  // PDF
  if (file.mimetype === "application/pdf") {
    const data = await pdfParse(file.buffer);
    return data.text;
  }

  // DOC / DOCX
  const result = await mammoth.extractRawText({
    buffer: file.buffer,
  });

  return result.value;
};
