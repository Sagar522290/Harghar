import cors from "cors";
import express from "express";
import type { RequestHandler } from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import { errorHandler } from "./middleware/error-handler";
import cartRoutes from "./routes/cartRoute.js";
import categoryRoutes from "./routes/categoryRoute.js";
import authRoutes from "./routes/auth.routes";
import healthRoutes from "./routes/health.routes";
import orderRoutes from "./routes/orderRoute.js";
import productRoutes from "./routes/productRoute.js";
import userRoutes from "./routes/userRoute.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.corsOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(Object.assign(new Error(`Origin ${origin} is not allowed by CORS.`), { status: 403 }));
      }
    },
  }),
);
app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));
app.use(express.json({ limit: "1mb" }));

app.get("/", (_request, response) => {
  response.json({ application: "HARghAR API", status: env.nodeEnv });
});
app.use("/api", healthRoutes);
if (env.apiOnlyMode) {
  const databaseUnavailable: RequestHandler = (_request, response) => {
    response.status(503).json({
      success: false,
      message: "This endpoint requires MongoDB; configure MONGODB_URI and disable API_ONLY_MODE.",
    });
  };

  for (const path of ["/api/auth", "/api/users", "/api/categories", "/api/products", "/api/cart", "/api/orders"]) {
    app.use(path, databaseUnavailable);
  }
} else {
  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/categories", categoryRoutes);
  app.use("/api/products", productRoutes);
  app.use("/api/cart", cartRoutes);
  app.use("/api/orders", orderRoutes);
}
app.use((_request, response) => {
  response.status(404).json({ success: false, message: "Route not found." });
});
app.use(errorHandler);

export default app;
