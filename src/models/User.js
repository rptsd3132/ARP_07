import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, select: false }, // If using credentials provider
    image: String,
    role: {
        type: String,
        enum: ['student', 'teacher', 'admin'],
        default: 'student'
    },
    status: {
        type: String,
        enum: ['live', 'offline'],
        default: 'offline'
    },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
