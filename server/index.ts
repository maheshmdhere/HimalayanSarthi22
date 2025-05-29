import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();

// Redirect middleware - handle all redirects to canonical HTTPS version
app.use((req, res, next) => {
  const host = req.get('host');
  const protocol = req.get('x-forwarded-proto') || req.protocol;
  const canonicalDomain = 'himalayansarthi.in';
  
  // Debug logging
  console.log(`[REDIRECT DEBUG] Host: ${host}, Protocol: ${protocol}, URL: ${req.url}`);
  
  // Skip redirects for localhost/development
  if (host?.includes('localhost') || host?.includes('127.0.0.1')) {
    return next();
  }
  
  let shouldRedirect = false;
  let redirectUrl = '';
  
  // Redirect from .replit.app to main domain
  if (host?.includes('replit.app')) {
    shouldRedirect = true;
    redirectUrl = `https://${canonicalDomain}${req.url}`;
    console.log(`[REDIRECT] Replit.app to main domain: ${redirectUrl}`);
  }
  // Remove www prefix and force HTTPS
  else if (host?.startsWith('www.')) {
    shouldRedirect = true;
    const cleanHost = host.substring(4);
    redirectUrl = `https://${cleanHost}${req.url}`;
    console.log(`[REDIRECT] WWW removal: ${redirectUrl}`);
  }
  // Force HTTPS for main domain
  else if (protocol !== 'https' && host === canonicalDomain) {
    shouldRedirect = true;
    redirectUrl = `https://${canonicalDomain}${req.url}`;
    console.log(`[REDIRECT] HTTP to HTTPS: ${redirectUrl}`);
  }
  
  if (shouldRedirect) {
    console.log(`[REDIRECT] Redirecting to: ${redirectUrl}`);
    return res.redirect(301, redirectUrl);
  }
  
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static files from media directory
app.use('/media', express.static('media'));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on port 5000
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = 5000;
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
