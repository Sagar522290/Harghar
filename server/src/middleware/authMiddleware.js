const { verifyToken } = require("../utils/generateToken");

function requireAuth(request, response, next) {
  const authorization = request.get("authorization");
  const match = authorization && authorization.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    response.status(401).json({ success: false, message: "A bearer token is required." });
    return;
  }

  try {
    const payload = verifyToken(match[1]);
    if (!payload || typeof payload === "string" || typeof payload.sub !== "string") {
      response.status(401).json({ success: false, message: "The authentication token is invalid." });
      return;
    }

    request.user = { id: payload.sub };
    next();
  } catch (error) {
    if (error.code === "JWT_SECRET_MISSING") {
      response.status(503).json({ success: false, message: error.message });
      return;
    }
    if (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError") {
      response.status(401).json({ success: false, message: "The authentication token is invalid or expired." });
      return;
    }
    next(error);
  }
}

async function requireAdmin(request, response, next) {
  requireAuth(request, response, async () => {
    const User = require("../models/userModel");
    const user = await User.findById(request.user.id).select("role").lean();
    if (!user || user.role !== "admin") {
      response.status(403).json({ success: false, message: "Admin access is required." });
      return;
    }
    next();
  });
}

module.exports = { requireAuth, requireAdmin };