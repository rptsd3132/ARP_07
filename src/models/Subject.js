import mongoose from 'mongoose';

const SubjectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    thumbnailUrl: String,
    playbackId: String, // Mux Playback ID
    assetId: String,    // Mux Asset ID
    duration: Number,   // Duration in seconds
}, { timestamps: true });

export default mongoose.models.Subject || mongoose.model('Subject', SubjectSchema);
