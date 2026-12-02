import app from "./app.js";
import { config } from "./config/index.js";
import { initDatabase } from "./db/migrate.js";

// Ensure tables exist before listening
await initDatabase();

app.listen(config.port, () => {
  console.log(`\n==================================================`);
  console.log(`  Two Fold Beauty API Server`);
  console.log(`  Listening on: http://localhost:${config.port}`);
  console.log(`  API Base:     http://localhost:${config.port}/api/v1`);
  console.log(`==================================================\n`);
});

