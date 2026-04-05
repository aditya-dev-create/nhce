import { Router } from "express";

const router = Router();

router.get("/rates", (_req, res) => {
  res.json({
    base: "USD",
    rates: {
      INR: 83.5,
      EUR: 0.92,
      GBP: 0.79,
      JPY: 149.5,
      AUD: 1.53,
    },
    updatedAt: new Date().toISOString(),
  });
});

export default router;
