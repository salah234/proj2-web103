import express from "express";
import TravelController from "../controllers/travelController.js";

const router = express.Router();

// API endpoint to get all travel spots
router.get("/", TravelController);

export default router;
