import type { NextFunction, Response } from "express";
import type { AuthenticatedRequest, UserRole } from "../citizen/middleware/isAuth.js";

const governmentAllowlist = (): Set<string> =>
  new Set(
    (process.env.GOVERNMENT_EMAILS || "")
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean)
  );

// The role claim alone is not enough for government: accounts that picked the
// role before the allowlist existed still carry it. The email must also be on
// GOVERNMENT_EMAILS. An empty list locks every government route.
export const isGovernmentUser = (user: AuthenticatedRequest["user"]): boolean =>
  !!user &&
  user.role === "government" &&
  typeof user.email === "string" &&
  governmentAllowlist().has(user.email.trim().toLowerCase());

export const hasRole = (user: AuthenticatedRequest["user"], ...roles: UserRole[]): boolean => {
  if (!user || !roles.includes(user.role)) return false;
  return user.role === "government" ? isGovernmentUser(user) : true;
};

// Must run after isAuth.
export const requireRole =
  (...roles: UserRole[]) =>
  (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: "Authorization token required" });
      return;
    }
    if (!hasRole(req.user, ...roles)) {
      res.status(403).json({ message: "You do not have permission to perform this action" });
      return;
    }
    next();
  };
