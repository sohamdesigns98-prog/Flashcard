import cors from "cors"
import dotenv from "dotenv"
import express from "express"

import connectDB from "./config/db.js"
import flashcardRoutes from "./routes/flashcardRoutes.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5001

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
)
app.use(express.json())

app.get("/", (_request, response) => {
  response.json({
    message: "Flashcard Learning App API is running.",
  })
})

app.get("/api/health", (_request, response) => {
  response.status(200).json({
    status: "ok",
  })
})

app.use("/api/flashcards", flashcardRoutes)

app.use((error, _request, response, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return response.status(400).json({
      message: "Invalid JSON in request body.",
    })
  }

  return next(error)
})

app.use((_request, response) => {
  response.status(404).json({
    message: "Route not found.",
  })
})

async function startServer() {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error("Server startup failed:", error.message)
    process.exit(1)
  }
}

startServer()
