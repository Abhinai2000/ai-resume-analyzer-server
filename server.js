import "./config/env.js";

import app from "./app.js";
import connectDB from "./config/db.js";

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
  console.log(
    "OPENAI KEY:",
    process.env.OPENAI_API_KEY ? "LOADED ✅" : "MISSING ❌"
  );
});
