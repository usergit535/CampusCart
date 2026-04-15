import JWT from "jsonwebtoken";
import Boom from "boom";
import redis from "../clients/redis.js";

// ── Sign Access Token ──
const signAccessToken = (data) => {
  return new Promise((resolve, reject) => {
    const payload = { ...data };
    const options = {
      expiresIn: "10d",
      issuer: "ecommerce.app",
    };

    JWT.sign(payload, process.env.JWT_SECRET, options, (err, token) => {
      if (err) {
        console.error("JWT Sign Error:", err);
        return reject(Boom.internal());
      }
      resolve(token);
    });
  });
};

// ── Verify Access Token ──
const verifyAccessToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return next(Boom.unauthorized("No token provided"));
  }

  const token = authHeader.includes(" ")
    ? authHeader.split(" ")[1]
    : authHeader;

  JWT.verify(token, process.env.JWT_SECRET, (err, payload) => {
    if (err) {
      return next(
        Boom.unauthorized(
          err.name === "JsonWebTokenError" ? "Invalid Token" : err.message
        )
      );
    }
    req.payload = payload;
    next();
  });
};

// ── Sign Refresh Token ──
const signRefreshToken = (user_id) => {
  return new Promise((resolve, reject) => {
    const payload = { user_id };
    const options = {
      expiresIn: "180d",
      issuer: "ecommerce.app",
    };

    JWT.sign(
      payload,
      process.env.JWT_REFRESH_SECRET,
      options,
      async (err, token) => {
        if (err) {
          console.error("Refresh JWT Sign Error:", err);
          return reject(Boom.internal());
        }
        try {
          await redis.set(String(user_id), token, 'EX', 180 * 24 * 60 * 60);
          resolve(token);
        } catch (redisErr) {
          console.error("Redis Error:", redisErr);
          return reject(Boom.internal());
        }
      }
    );
  });
};

// ── Verify Refresh Token ──
const verifyRefreshToken = (refresh_token) => {
  return new Promise(async (resolve, reject) => {
    try {
      const payload = JWT.verify(
        refresh_token,
        process.env.JWT_REFRESH_SECRET
      );

      const stored = await redis.get(String(payload.user_id));

      if (stored !== refresh_token) {
        return reject(Boom.unauthorized("Invalid refresh token"));
      }

      resolve(payload.user_id);
    } catch (err) {
      return reject(Boom.unauthorized("Invalid or expired refresh token"));
    }
  });
};

export {
  signAccessToken,
  verifyAccessToken,
  signRefreshToken,
  verifyRefreshToken,
};