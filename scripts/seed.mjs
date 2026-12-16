import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load env vars
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env.local') });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('Please define the MONGODB_URI environment variable inside .env.local');
    process.exit(1);
}

// Define Schemas inline to avoid importing TS models in JS script (or could use babel-node)
// Simplified versions just for seeding
const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, select: false },
    image: String,
    role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
    status: { type: String, enum: ['live', 'offline'], default: 'offline' },
}, { timestamps: true });

const SubjectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    thumbnailUrl: String,
    playbackId: String,
    assetId: String,
    duration: Number,
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Subject = mongoose.models.Subject || mongoose.model('Subject', SubjectSchema);

// Password hashing (using bcryptjs)
// Since we can't easily import bcrypt in this simplified script without type issues if we mixed, 
// let's just use a hardcoded hash for "password123" or similar, OR import bcryptjs
import bcrypt from 'bcryptjs';

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        // cleanup
        // await User.deleteMany({});
        // await Subject.deleteMany({});
        // console.log('Cleared existing data');

        const hashedPassword = await bcrypt.hash('password123', 10);

        // Create Admin
        const admin = await User.findOneAndUpdate(
            { email: 'admin@example.com' },
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: hashedPassword,
                role: 'admin',
                image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
            },
            { upsert: true, new: true }
        );
        console.log('Admin user created/updated: admin@example.com / password123');

        // Create Teacher
        const teacher = await User.findOneAndUpdate(
            { email: 'teacher@example.com' },
            {
                name: 'Professor X',
                email: 'teacher@example.com',
                password: hashedPassword,
                role: 'teacher',
                image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Professor'
            },
            { upsert: true, new: true }
        );
        console.log('Teacher user created/updated: teacher@example.com / password123');

        // Create Subjects
        const subjects = [
            {
                title: 'Advanced React patterns',
                description: 'Deep dive into React composition and rendering patterns.',
                teacher: teacher._id,
                thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop',
                playbackId: 'MockPlaybackId1' // Replace with real Mux ID if available
            },
            {
                title: 'MongoDB for Architects',
                description: 'Designing scalable schemas for modern apps.',
                teacher: teacher._id,
                thumbnailUrl: 'https://images.unsplash.com/photo-1594904351111-a072f80b1a71?w=800&auto=format&fit=crop',
                playbackId: 'MockPlaybackId2'
            },
            {
                title: 'UX/UI Masterclass',
                description: 'Creating glassmorphic interfaces with Tailwind.',
                teacher: teacher._id,
                thumbnailUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop',
                playbackId: 'MockPlaybackId3'
            }
        ];

        for (const sub of subjects) {
            await Subject.findOneAndUpdate(
                { title: sub.title },
                sub,
                { upsert: true }
            );
        }
        console.log('Subjects created');

        console.log('Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seed();
