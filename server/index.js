import app from "./app.js";
import { connectDatabase } from "./config/database.js";

await connectDatabase();

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`AI Venture Studio API running on http://localhost:${port}`);
});
