import dotenv from "dotenv"
import mongoose from "mongoose"
import path from "path"
import { fileURLToPath } from "url"

import connectDB from "../config/db.js"
import Flashcard from "../models/Flashcard.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.resolve(__dirname, "../.env") })

const sampleFlashcards = [
  {
    question: "What is the fastest land animal?",
    answer: "The cheetah.",
    category: "General Knowledge",
    difficulty: "Easy",
  },
  {
    question: "How many hearts does an octopus have?",
    answer: "Three.",
    category: "Fun Facts",
    difficulty: "Medium",
  },
  {
    question: "Which country has the most pyramids in the world?",
    answer: "Sudan.",
    category: "Geography",
    difficulty: "Medium",
  },
  {
    question: "What is the capital of Japan?",
    answer: "Tokyo.",
    category: "General Knowledge",
    difficulty: "Easy",
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "Mars.",
    category: "Space",
    difficulty: "Easy",
  },
  {
    question: "Who painted the Mona Lisa?",
    answer: "Leonardo da Vinci.",
    category: "Art",
    difficulty: "Medium",
  },
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language.",
    category: "Coding",
    difficulty: "Easy",
  },
  {
    question: "Which ocean is the largest on Earth?",
    answer: "The Pacific Ocean.",
    category: "Geography",
    difficulty: "Easy",
  },
]

async function seedFlashcards() {
  try {
    await connectDB()

    await Flashcard.deleteMany({})
    await Flashcard.insertMany(sampleFlashcards)

    console.log("Sample flashcards seeded successfully.")
  } catch (error) {
    console.error("Seeding failed:", error.message)
  } finally {
    await mongoose.connection.close()
    process.exit()
  }
}

seedFlashcards()