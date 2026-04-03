import express from "express"

import {
  createFlashcard,
  deleteFlashcard,
  getFlashcards,
  markFlashcardReviewed,
  updateFlashcard,
} from "../controllers/flashcardController.js"

const router = express.Router()

router.get("/", getFlashcards)
router.post("/", createFlashcard)
router.put("/:id", updateFlashcard)
router.delete("/:id", deleteFlashcard)
router.patch("/:id/review", markFlashcardReviewed)

export default router
