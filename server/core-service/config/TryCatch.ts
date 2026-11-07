import type { Request, Response, NextFunction } from "express";

type AsyncController = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<void>;

const TryCatch = (handler: AsyncController) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await handler(req, res, next);
    } catch (error: any) {
      if (typeof error?.status === "number") {
        res.status(error.status).json({ message: error.message });
        return;
      }
      if (error?.code === 11000) {
        res.status(409).json({ message: "This record already exists" });
        return;
      }
      console.error("Core Service Error:", error);
      res.status(500).json({
        message: error?.message || "Internal Server Error",
      });
    }
  };
};

export default TryCatch;

