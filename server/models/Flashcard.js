import mongoose from "mongoose"

const flashcardSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Question is required"],
      trim: true,
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      default: "General",
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
    reviewed: {
      type: Boolean,
      default: false,
    },
    timesReviewed: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastReviewed: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (_document, returnedObject) => {
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
      },
    },
  }
)

const Flashcard = mongoose.model("Flashcard", flashcardSchema)

export default Flashcard
