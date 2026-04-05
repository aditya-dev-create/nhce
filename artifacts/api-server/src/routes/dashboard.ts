import { Router } from "express";
import { db, walletsTable, transactionsTable } from "@workspace/db";
import { eq, count, sql } from "drizzle-orm";

const router = Router();

const DEFAULT_USER_ID = "user-001";

router.get("/dashboard/summary", async (req, res) => {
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

    const completedResult = await db.select({ count: count() })
      .from(transactionsTable)
      .where(eq(transactionsTable.status, "completed"));

    const pendingResult = await db.select({ count: count() })
      .from(transactionsTable)
      .where(eq(transactionsTable.status, "pending"));

    res.json({
      totalEarningsUsd: parseFloat(wallet.totalEarningsUsd),
      savedVsTraditionalUsd: parseFloat(wallet.savedVsTraditionalUsd),
      completedTransactions: Number(completedResult[0]?.count ?? 0),
      pendingTransactions: Number(pendingResult[0]?.count ?? 0),
      avgFeePercent: 0.5,
      traditionalFeePercent: 4.5,
      walletBalances: {
        USD: parseFloat(wallet.balanceUsd),
        INR: parseFloat(wallet.balanceInr),
        EUR: parseFloat(wallet.balanceEur),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get dashboard summary");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/earnings", async (_req, res) => {
  const months = [
    { month: "Oct 2024", earningsUsd: 3200, transactionCount: 18 },
    { month: "Nov 2024", earningsUsd: 4100, transactionCount: 23 },
    { month: "Dec 2024", earningsUsd: 5800, transactionCount: 31 },
    { month: "Jan 2025", earningsUsd: 4900, transactionCount: 27 },
    { month: "Feb 2025", earningsUsd: 6200, transactionCount: 34 },
    { month: "Mar 2025", earningsUsd: 7100, transactionCount: 41 },
    { month: "Apr 2025", earningsUsd: 6800, transactionCount: 39 },
    { month: "May 2025", earningsUsd: 8200, transactionCount: 48 },
    { month: "Jun 2025", earningsUsd: 7500, transactionCount: 44 },
    { month: "Jul 2025", earningsUsd: 9100, transactionCount: 52 },
    { month: "Aug 2025", earningsUsd: 8700, transactionCount: 49 },
    { month: "Sep 2025", earningsUsd: 10400, transactionCount: 58 },
  ];

  res.json(months);
});

export default router;
