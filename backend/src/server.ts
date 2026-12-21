import {env} from "./config/env";
import app from "./app";
import { connectDB } from "./config/prisma";

connectDB().then(() => {
  app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT}`);
  });
});
