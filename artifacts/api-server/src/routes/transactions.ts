import { Router } from "express";
import { db, transactionsTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { z } from "zod/v4";
import { CreateTransferBody } from "@workspace/api-zod";
import { randomUUID } from "crypto";

const router = Router();

const RATES: Record<string, number> = {
  USD: 1,
  INR: 83.5,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.5,
  AUD: 1.53,
};

router.get("/transactions", async (req, res) => {
  try {
    const rows = await db.query.transactionsTable.findMany({
      orderBy: [desc(transactionsTable.timestamp)],
      limit: 50,
    });

    const result = rows.map((r) => ({
      id: r.txId,
      fromAddress: r.fromAddress,
      toAddress: r.toAddress,
      amount: parseFloat(r.amount),
      currency: r.currency,
      convertedAmount: parseFloat(r.convertedAmount),
      convertedCurrency: r.convertedCurrency,
      fee: parseFloat(r.fee),
      status: r.status,
      timestamp: r.timestamp.toISOString(),
    }));

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list transactions");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/transfer", async (req, res) => {
  try {
    const body = CreateTransferBody.parse(req.body);

    const fromRate = RATES[body.currency] ?? 1;
    const toRate = RATES[body.toCurrency] ?? 1;
    const convertedAmount = (body.amount / fromRate) * toRate;
    const fee = body.amount * 0.005;

    const [tx] = await db.insert(transactionsTable).values({
      txId: `0x${randomUUID().replace(/-/g, "").slice(0, 40)}`,
      fromAddress: "0xA1B2C3D4E5F60718293A4B5C6D7E8F901234ABCD",
      toAddress: body.toAddress,
      amount: body.amount.toString(),
      currency: body.currency,
      convertedAmount: convertedAmount.toFixed(6),
      convertedCurrency: body.toCurrency,
      fee: fee.toFixed(6),
      status: "completed",
      timestamp: new Date(),
    }).returning();

    res.status(201).json({
      id: tx.txId,
      fromAddress: tx.fromAddress,
      toAddress: tx.toAddress,
      amount: parseFloat(tx.amount),
      currency: tx.currency,
      convertedAmount: parseFloat(tx.convertedAmount),
      convertedCurrency: tx.convertedCurrency,
      fee: parseFloat(tx.fee),
      status: tx.status,
      timestamp: tx.timestamp.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create transfer");
    res.status(400).json({ error: "Invalid request" });
  }
});

export default router;
