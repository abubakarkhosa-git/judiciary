import { Router } from "express";
import controller from "./controller.js";

import isAdmin from "../../middleware/isAdmin.js";
import isAuthorized from "../../middleware/auth.js";
const router = Router();

router.use(isAuthorized);
router.use(isAdmin);
router

  .post("/forms/feedback", controller.addFeedback)
  .get("/forms/request", controller.getFormRequests)
  .post("/forms/status", controller.updateFormStatus)
  .get("/forms/analytics", controller.adminDashboard);

export default router;
