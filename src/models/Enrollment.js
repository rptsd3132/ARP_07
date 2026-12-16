import mongoose from 'mongoose';

const EnrollmentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: true
    },
    progress: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    },
    isFavorite: { type: Boolean, default: false },
    completed: { type: Boolean, default: false },
    lastAccessed: { type: Date, default: Date.now }
}, { timestamps: true });

// Ensure a user can only enroll in a subject once
EnrollmentSchema.index({ user: 1, subject: 1 }, { unique: true });

export default mongoose.models.Enrollment || mongoose.model('Enrollment', EnrollmentSchema);
