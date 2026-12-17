import cors from "cors";
import express from "express";
import helmet from "helmet";
import session from "express-session";
import MongoStore from "connect-mongo";
import morgan from "morgan";
import { env } from "./config/env";
import { errorHandler } from "./middleware/error-handler";
import { verifyRequestOrigin } from "./middleware/origin-check.middleware";
import authRoutes from "./routes/auth.routes";
import healthRoutes from "./routes/health.routes";

const app = express();

const sessionStore =
  !env.apiOnlyMode && env.mongoUri
    ? MongoStore.create({
        mongoUrl: env.mongoUri,
        collectionName: "adminSessions",
        ttl: Math.floor(env.sessionTtlMs / 1000),
        autoRemove: "native",
      })
    : undefined;

if (env.isProduction) {
  app.set("trust proxy", 1);
}

app.use(helmet());
app.use(
  cors({
    credentials: true,
    origin(origin, callback) {
      if (!origin || env.corsOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`Origin ${origin} is not allowed by CORS.`));
      }
    },
  }),
);
app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));
app.use(express.json());
app.use(
  session({
    name: env.sessionCookieName,
    secret: env.sessionSecret,
    resave: false,
    saveUninitialized: false,
    rolling: true,
    store: sessionStore,
    cookie: {
      httpOnly: true,
      sameSite: env.sessionSameSite,
      secure: env.isProduction,
      maxAge: env.sessionTtlMs,
      path: "/",
    },
  }),
);
app.use(verifyRequestOrigin);

app.get("/", (_request, response) => {
  response.json({ application: "HARghAR API", status: "development" });
});
app.use("/api", healthRoutes);
app.use("/api", authRoutes);
app.use(errorHandler);

export default app;
