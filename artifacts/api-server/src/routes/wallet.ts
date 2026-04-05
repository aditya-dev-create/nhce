import { Router } from "express";
import { db, walletsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

const DEFAULT_USER_ID = "user-001";

router.get("/wallet", async (req, res) => {
  try {
    let wallet = await db.query.walletsTable.findFirst({
      where: eq(walletsTable.userId, DEFAULT_USER_ID),
    });

    if (!wallet) {
      const [created] = await db.insert(walletsTable).values({
        userId: DEFAULT_USER_ID,
        balanceUsd: "12450.75",
        balanceInr: "1025000.50",
        balanceEur: "9820.30",
        totalEarningsUsd: "48920.00",
        savedVsTraditionalUsd: "1834.50",
      }).returning();
      wallet = created;
    }

    res.json({
      userId: wallet.userId,
      balances: {
        USD: parseFloat(wallet.balanceUsd),
        INR: parseFloat(wallet.balanceInr),
        EUR: parseFloat(wallet.balanceEur),
      },
      totalEarningsUsd: parseFloat(wallet.totalEarningsUsd),
      savedVsTraditionalUsd: parseFloat(wallet.savedVsTraditionalUsd),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get wallet");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
