import mongoose from 'mongoose';

const XAPIStatementSchema = new mongoose.Schema({
    actor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    verb: {
        id: { type: String, required: true }, // e.g., "http://adlnet.gov/expapi/verbs/completed"
        display: { type: Map, of: String }    // e.g., { "en-US": "completed" }
    },
    object: {
        id: { type: String, required: true }, // e.g., subject URL or video ID
        definition: { type: Map, of: mongoose.Schema.Types.Mixed }
    },
    result: {
        score: {
            raw: Number,
            min: Number,
            max: Number,
            scaled: Number
        },
        success: Boolean,
        completion: Boolean,
        response: String,
        duration: String
    },
    timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.models.XAPIStatement || mongoose.model('XAPIStatement', XAPIStatementSchema);
