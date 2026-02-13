import express from "express"
import cors from "cors"
import mongoose from 'mongoose'
import Meeting from "./models/meetings.model.js"
import * as dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8080

app.use(cors())
app.use(express.json())

// GET all meetings
app.get("/api/meetings", async (req, res) => {
  try {
    const meetings = await Meeting.find()
    res.status(200).json(meetings)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// POST a new meeting
app.post("/api/meetings", async (req, res) => {
  try {
    const meeting = new Meeting(req.body)
    await meeting.save()
    res.status(201).json(meeting)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// PUT update a meeting
app.put('/api/meetings/:id', async (req, res) => {
  try {
    const meeting = await Meeting.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: false }
    )
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting not found' })
    }
    const formattedMeeting = {
      ...meeting.toObject(),
      id: meeting._id.toString(),
    }
    res.json(formattedMeeting)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE a meeting
app.delete("/api/meetings/:id", async (req, res) => {
  try {
    const meeting = await Meeting.findByIdAndDelete(req.params.id)
    if (!meeting) {
      return res.status(404).json({ error: "Meeting not found" })
    }
    res.json({ message: "Meeting deleted successfully" })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB")
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err)
  })
