import mongoose from "mongoose"

import Flashcard from "../models/Flashcard.js"

function validateFlashcardInput({ question, answer, category, difficulty }) {
  const errors = {}

  if (!question?.trim()) {
    errors.question = "Question is required."
  }

  if (!answer?.trim()) {
    errors.answer = "Answer is required."
  }

  if (!category?.trim()) {
    errors.category = "Category is required."
  }

  if (!["Easy", "Medium", "Hard"].includes(difficulty)) {
    errors.difficulty = "Difficulty must be Easy, Medium, or Hard."
  }

  return errors
}

function validateFlashcardId(id) {
  if (!mongoose.isValidObjectId(id)) {
    return {
      message: "Invalid flashcard ID.",
    }
  }

  return null
}

async function getFlashcards(_request, response) {
  try {
    const flashcards = await Flashcard.find().sort({ createdAt: -1 })

    response.status(200).json(flashcards)
  } catch (error) {
    response.status(500).json({
      message: "Failed to fetch flashcards.",
      error: error.message,
    })
  }
}

async function createFlashcard(request, response) {
  const { question, answer, category, difficulty } = request.body
  const errors = validateFlashcardInput({ question, answer, category, difficulty })

  if (Object.keys(errors).length > 0) {
    return response.status(400).json({
      message: "Invalid flashcard data.",
      errors,
    })
  }

  try {
    const flashcard = await Flashcard.create({
      question: question.trim(),
      answer: answer.trim(),
      category: category.trim(),
      difficulty,
    })

    return response.status(201).json(flashcard)
  } catch (error) {
    return response.status(500).json({
      message: "Failed to create flashcard.",
      error: error.message,
    })
  }
}

async function updateFlashcard(request, response) {
  const { id } = request.params
  const { question, answer, category, difficulty } = request.body
  const idError = validateFlashcardId(id)
  const errors = validateFlashcardInput({ question, answer, category, difficulty })

  if (idError) {
    return response.status(400).json(idError)
  }

  if (Object.keys(errors).length > 0) {
    return response.status(400).json({
      message: "Invalid flashcard data.",
      errors,
    })
  }

  try {
    const updatedFlashcard = await Flashcard.findByIdAndUpdate(
      id,
      {
        question: question.trim(),
        answer: answer.trim(),
        category: category.trim(),
        difficulty,
      },
      {
        new: true,
        runValidators: true,
      }
    )

    if (!updatedFlashcard) {
      return response.status(404).json({
        message: "Flashcard not found.",
      })
    }

    return response.status(200).json(updatedFlashcard)
  } catch (error) {
    return response.status(500).json({
      message: "Failed to update flashcard.",
      error: error.message,
    })
  }
}

async function deleteFlashcard(request, response) {
  const { id } = request.params
  const idError = validateFlashcardId(id)

  if (idError) {
    return response.status(400).json(idError)
  }

  try {
    const deletedFlashcard = await Flashcard.findByIdAndDelete(id)

    if (!deletedFlashcard) {
      return response.status(404).json({
        message: "Flashcard not found.",
      })
    }

    return response.status(200).json({
      message: "Flashcard deleted successfully.",
      id,
    })
  } catch (error) {
    return response.status(500).json({
      message: "Failed to delete flashcard.",
      error: error.message,
    })
  }
}

async function markFlashcardReviewed(request, response) {
  const { id } = request.params
  const idError = validateFlashcardId(id)

  if (idError) {
    return response.status(400).json(idError)
  }

  try {
    const flashcard = await Flashcard.findById(id)

    if (!flashcard) {
      return response.status(404).json({
        message: "Flashcard not found.",
      })
    }

    flashcard.reviewed = true
    flashcard.timesReviewed += 1
    flashcard.lastReviewed = new Date()

    await flashcard.save()

    return response.status(200).json(flashcard)
  } catch (error) {
    return response.status(500).json({
      message: "Failed to mark flashcard as reviewed.",
      error: error.message,
    })
  }
}

export {
  createFlashcard,
  deleteFlashcard,
  getFlashcards,
  markFlashcardReviewed,
  updateFlashcard,
}
