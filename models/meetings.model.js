import mongoose from 'mongoose'

const actionItemSchema = new mongoose.Schema({
  description: { type: String, required: true },
  owner: { type: String, required: true },
  dueDate: { type: String, required: true },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' }
})

const decisionSchema = new mongoose.Schema({
  description: { type: String, required: true },
})

const meetingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: String, required: true },
  attendees: [{ type: String }],
  minutes: { type: String, default: '' },
  actionItems: [actionItemSchema],
  decisions: [decisionSchema],
}, { timestamps: true })

// Adds id field to all responses
meetingSchema.set('toObject', { virtuals: true })
meetingSchema.set('toJSON', { virtuals: true })

actionItemSchema.set('toObject', { virtuals: true })
actionItemSchema.set('toJSON', { virtuals: true })

decisionSchema.set('toObject', { virtuals: true })
decisionSchema.set('toJSON', { virtuals: true })

const Meeting = mongoose.model('Meeting', meetingSchema)

export default Meeting