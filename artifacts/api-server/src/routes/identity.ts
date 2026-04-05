import { Router } from "express";
import { db, identityTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { SubmitIdentityBody } from "@workspace/api-zod";

const router = Router();

const DEFAULT_USER_ID = "user-001";

router.get("/identity", async (req, res) => {
  try {
    let identity = await db.query.identityTable.findFirst({
      where: eq(identityTable.userId, DEFAULT_USER_ID),
    });

    if (!identity) {
      const [created] = await db.insert(identityTable).values({
        userId: DEFAULT_USER_ID,
        verified: false,
        status: "unverified",
      }).returning();
      identity = created;
    }

    res.json({
      verified: identity.verified,
      status: identity.status,
      submittedAt: identity.submittedAt?.toISOString() ?? null,
      verifiedAt: identity.verifiedAt?.toISOString() ?? null,
      documentType: identity.documentType ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get identity status");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/identity", async (req, res) => {
  try {
    const body = SubmitIdentityBody.parse(req.body);

    let identity = await db.query.identityTable.findFirst({
      where: eq(identityTable.userId, DEFAULT_USER_ID),
    });

    const submittedAt = new Date();

    if (!identity) {
      const [created] = await db.insert(identityTable).values({
        userId: DEFAULT_USER_ID,
        verified: false,
        status: "pending",
        documentType: body.documentType,
        documentName: body.documentName,
        submittedAt,
      }).returning();
      identity = created;
    } else {
      const [updated] = await db.update(identityTable)
        .set({
          verified: false,
          status: "pending",
          documentType: body.documentType,
          documentName: body.documentName,
          submittedAt,
        })
        .where(eq(identityTable.userId, DEFAULT_USER_ID))
        .returning();
      identity = updated;
    }

    res.json({
      verified: identity.verified,
      status: identity.status,
      submittedAt: identity.submittedAt?.toISOString() ?? null,
      verifiedAt: identity.verifiedAt?.toISOString() ?? null,
      documentType: identity.documentType ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to submit identity");
    res.status(400).json({ error: "Invalid request" });
  }
});

export default router;
