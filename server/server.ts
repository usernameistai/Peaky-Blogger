import express from "express";
import type { ErrorRequestHandler } from "express";
import session from "express-session";
import mongoose from "mongoose";
import passport from "passport";
import path from "node:path";
import { fileURLToPath } from "node:url";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import MongoStore from "connect-mongo";

import { mongoSantize } from "./middleware.js";
import { connectDB, port } from "./config.js";
import User from "./models/user.js";
import { healthCheck } from "./controllers/health.controller.js";

import userRoutes from "./routes/users.js";
import walksRoutes from "./routes/walks.js";
import homehubRoutes from "./routes/homehubs.js";
import emailRoutes from "./routes/email.js";
import reviewsRoutes from "./routes/reviews.js";

const app = express();
const isProd = process.env.NODE_ENV === "production";

// --------------------------------------------------
// 1. Environment and proxy configuration
// --------------------------------------------------

const secret = process.env.SECRET;
if (!secret) {
  throw new Error("SECRET is missing from environment variables");
}

if (isProd) {
  const trustProxyHops = Number(process.env.TRUST_PROXY_HOPS ?? "1");
  if (!Number.isInteger(trustProxyHops) || trustProxyHops < 0) {
    throw new Error("Invalid TRUST_PROXY_HOPS configuration");
  }
  app.set("trust proxy", trustProxyHops);
}

// --------------------------------------------------
// 2. Database connection event handling
// --------------------------------------------------

mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

// --------------------------------------------------
// 3.Helmet Security Headers & Content Security Policy
// --------------------------------------------------

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        objectSrc: ["'none'"],

        scriptSrc: ["'self'"],
        scriptSrcAttr: ["'none'"],

        styleSrc: ["'self'", "'unsafe-inline'"],

        imgSrc: [
          "'self'",
          "data:",
          "blob:",
          "https://res.cloudinary.com",
        ],

        fontSrc: ["'self'"],

        connectSrc: [
          "'self'",
          "https://api.mapbox.com",
          "https://events.mapbox.com",
          "https://*.tiles.mapbox.com",
        ],

        workerSrc: ["'self'", "blob:"],

        upgradeInsecureRequests: isProd ? [] : null,
      },
    },
  })
);

app.use(compression());

// --------------------------------------------------
// 4. Static files (if serving uploaded assets/favicons)
// --------------------------------------------------

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const clientBuildPath = path.resolve(
  __dirname,
  "../../client/dist"
);

if (isProd) {
  app.use(express.static(clientBuildPath));
}

// --------------------------------------------------
// 5. API rate limiting & request parsing
// --------------------------------------------------

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
app.use(mongoSantize);

// --------------------------------------------------
// 6. Passport configuration
// --------------------------------------------------

passport.use(User.createStrategy());

passport.serializeUser((user, done) => {
  done(null, (user as { _id: mongoose.Types.ObjectId })._id.toString());
});

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await User.findById(id).select("-hash -salt");
    if (!user) {
      return done(null, false);
    }
    done(null, user);
  } catch (err) {
    done(err);
  }
});

// --------------------------------------------------
// 7. Start server after MongoDB connects
// --------------------------------------------------

const startServer = async () => {
  try {
    await connectDB();

    const store = MongoStore.create({
      client: mongoose.connection.getClient(),
      touchAfter: 24 * 60 * 60,
    });

    store.on("error", (err) => {
      console.error("Session Store Error:", err);
    });

    const sameSite =
      isProd && process.env.SESSION_SAME_SITE === "none" ? "none" : "lax";

    app.use(
      session({
        store,
        name: "session",
        secret,
        resave: false,
        saveUninitialized: false,
        cookie: {
          httpOnly: true,
          secure: isProd,
          sameSite,
          maxAge: 1000 * 60 * 60 * 24 * 7,
        },
      })
    );

    app.use(passport.initialize());
    app.use(passport.session());

    // ------------------------------------------------
    // 8. Routes
    // ------------------------------------------------

    app.get("/healthcheck", healthCheck);
    app.use("/api", userRoutes);
    app.use("/api", homehubRoutes);
    app.use("/api/walks", walksRoutes);
    app.use("/api/walks/:id/reviews", reviewsRoutes);
    app.use("/api/email", emailRoutes);

    // ------------------------------------------------
    // 9. 404 & Global error handler
    // ------------------------------------------------

    // API 404
    app.use("/api", (_req, res) => {
      res.status(404).json({
        message: "Endpoint not found"
      });
    });

    // React SPA fallback
    if (isProd) {
      app.get("/{*splat}", (_req, res) => {
        res.sendFile(path.join(clientBuildPath, "index.html"));
      });
    }

    // General 404
    app.use((_req, res) => {
      res.status(404).json({
        message: "Page not found"
      });
    });

    interface HttpError extends Error {
      status?: number;
      statusCode?: number;
    }

    const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
      if (res.headersSent) {
        return next(err);
      }

      const error = err as HttpError;
      const candidate = error.statusCode ?? error.status;
      const status =
        typeof candidate === "number" && candidate >= 400 && candidate < 600
          ? candidate
          : 500;

      const message =
        err instanceof Error ? err.message : "An unexpected error occurred";

      if (status >= 500) {
        console.error("Server error:", err);
      }

      res.status(status).json({
        message: isProd && status >= 500 ? "Internal Server Error" : message,
      });
    };

    app.use(errorHandler);

    // ------------------------------------------------
    // 10. Start listening & Graceful shutdown
    // ------------------------------------------------

    const server = app.listen(port, () => {
      console.log(`Serving on port ${port}`);
    });

    let shuttingDown = false;

    const shutdown = (signal: NodeJS.Signals) => {
      if (shuttingDown) return;
      shuttingDown = true;

      console.log(`${signal} received. Shutting down...`);

      const forceExitTimer = setTimeout(() => {
        console.error("Graceful shutdown timed out");
        process.exit(1);
      }, 10_000);

      forceExitTimer.unref();

      server.close((serverError) => {
        void (async () => {
          try {
            await mongoose.connection.close();
            if (serverError) throw serverError;
            console.log("Server shut down successfully");
            process.exitCode = 0;
          } catch (err) {
            console.error("Shutdown error:", err);
            process.exitCode = 1;
          } finally {
            clearTimeout(forceExitTimer);
          }
        })();
      });
    };

    process.once("SIGTERM", () => shutdown("SIGTERM"));
    process.once("SIGINT", () => shutdown("SIGINT"));
  } catch (err) {
    console.error("Server startup failed:", err);
    process.exit(1);
  }
};

void startServer();