const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const { assertJwtSecret, generateToken, hashPassword, verifyPassword } = require("../utils/generateToken");

function serializeUser(user) {
  return { id: String(user._id), name: user.name, email: user.email, role: user.role };
}

async function register(request, response) {
  const { name, email, password } = request.body || {};
  if (
    typeof name !== "string" ||
    name.trim().length < 2 ||
    name.trim().length > 100 ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 128
  ) {
    response.status(400).json({ success: false, message: "Enter a valid name, email, and password (8-128 characters)." });
    return;
  }

  assertJwtSecret();
  const normalizedEmail = email.trim().toLowerCase();
  if (await User.exists({ email: normalizedEmail })) {
    response.status(409).json({ success: false, message: "An account with this email already exists." });
    return;
  }

  try {
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: await hashPassword(password),
    });
    response.status(201).json({ success: true, token: generateToken(user._id), user: serializeUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      response.status(409).json({ success: false, message: "An account with this email already exists." });
      return;
    }
    throw error;
  }
}

async function login(request, response) {
  const { email, password } = request.body || {};
  if (typeof email !== "string" || typeof password !== "string") {
    response.status(400).json({ success: false, message: "Email and password are required." });
    return;
  }

  assertJwtSecret();
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    response.status(401).json({ success: false, message: "Email or password is incorrect." });
    return;
  }

  response.json({ success: true, token: generateToken(user._id), user: serializeUser(user) });
}

async function adminLogin(request, response) {
  const { email, password } = request.body || {};
  if (typeof email !== "string" || typeof password !== "string") {
    response.status(400).json({ message: "Email and password are required." });
    return;
  }

  assertJwtSecret();
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
  const passwordMatches = user && (
    /^\$2[aby]\$/.test(user.passwordHash)
      ? await bcrypt.compare(password, user.passwordHash)
      : await verifyPassword(password, user.passwordHash)
  );
  if (!passwordMatches) {
    response.status(401).json({ message: "Invalid credentials" });
    return;
  }
  if (user.role !== "admin") {
    response.status(403).json({ message: "Not an admin" });
    return;
  }

  const id = String(user._id);
  const token = generateToken(id, { id, email: user.email, role: user.role });
  response.json({ token, user: serializeUser(user) });
}

async function getCurrentUser(request, response) {
  const user = await User.findById(request.user.id);
  if (!user) {
    response.status(401).json({ success: false, message: "The account for this token no longer exists." });
    return;
  }
  response.json({ success: true, user: serializeUser(user) });
}

module.exports = { adminLogin, getCurrentUser, login, register };