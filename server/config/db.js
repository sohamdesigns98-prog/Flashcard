import mongoose from "mongoose"

async function connectDB() {
  const mongoUri = process.env.MONGODB_URI

  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing. Add it to your server/.env file.")
  }

  try {
    const connection = await mongoose.connect(mongoUri)

    console.log(`MongoDB connected: ${connection.connection.host}`)
  } catch (error) {
    console.error("MongoDB connection failed:", error.message)
    process.exit(1)
  }
}

export default connectDB
