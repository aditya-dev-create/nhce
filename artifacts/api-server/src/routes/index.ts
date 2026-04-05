import { Router, type IRouter } from "express";
import healthRouter from "./health";
import walletRouter from "./wallet";
import transactionsRouter from "./transactions";
import ratesRouter from "./rates";
import dashboardRouter from "./dashboard";
import identityRouter from "./identity";

const router: IRouter = Router();

router.use(healthRouter);
router.use(walletRouter);
router.use(transactionsRouter);
router.use(ratesRouter);
router.use(dashboardRouter);
router.use(identityRouter);

export default router;
