import { db } from "../prisma/db.js";
import ApiError from "../utils/apiError.utils.js";
import { verifyAccessToken } from "../utils/jwt.utils.js";

// Authentication middleware
export const protect = async (req, res, next) => {
  try {
    // Read the access token from the HttpOnly cookie.
    const token = req.cookies.accessToken;

    if (!token) {
      throw new ApiError(401, "Not authorized, no access token.");
    }

    let decoded;

    // Verify the JWT signature, expiration and token type.
    try {
      decoded = verifyAccessToken(token);
    } catch {
      throw new ApiError(401, "Invalid or expired access token.");
    }

    // Find the user associated with the token.
    const user = await db.orm.public.User.where({
      id: decoded.id,
    })
      .include("role")
      .first();

    if (!user) {
      throw new ApiError(401, "User not found.");
    }

    if (!user.role) {
      throw new ApiError(403, "User role is not assigned.");
    }

    // Make the authenticated user available to subsequent middleware/controllers.
    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

// Authorization middleware
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, "Authentication required."));
    }

    if (!roles.includes(req.user.role?.name)) {
      return next(
        new ApiError(403, "You do not have permission to perform this action."),
      );
    }

    next();
  };
};
