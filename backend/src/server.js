import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";

const port = process.env.PORT || 5000;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET must be set to a random value of at least 32 characters.");
  process.exit(1);
}

try {
  await connectDatabase();
  app.listen(port, () => console.log(`API server listening on port ${port}`));
} catch (error) {
  console.error("Server startup failed:", error.message);
  process.exit(1);
}
