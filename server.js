import { createServer } from 'http';
import app from './src/app.js';
import { connectDB } from './src/config/db.js';

const port = process.env.PORT || 3000;

(async () => {
  await connectDB();
  const server = createServer(app);
  server.listen(port, () => {
    console.log(`FoodExpress API listening on port ${port}`);
  });
})();
