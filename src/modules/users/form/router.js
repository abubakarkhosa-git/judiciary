import { Router } from "express";
import controller from "./controller.js";
import { isAuthorized } from "../../../middleware/index.js";
import {
  fileUpload,
  handleFileUploadErrors,
} from "../../../middleware/uploadFileMiddleware.js";

const router = Router();

router

  .post("/form", isAuthorized, controller.addFormTypeAndRegistry)
  .put(
    "/form",
    isAuthorized,
    fileUpload,
    handleFileUploadErrors,
    controller.updateFormSection
  )
  .get("/view/:id", isAuthorized, controller.viewForm)
  .get("/analytics", isAuthorized, controller.userDashboard)
  .delete("/deleteForm/:id", isAuthorized, controller.deleteForm);

export default router;
