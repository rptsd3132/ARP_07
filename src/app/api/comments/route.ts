import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Comment from "@/models/Comment";
// Populate user
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const subjectId = searchParams.get("subjectId");

    if (!subjectId) return NextResponse.json({ error: "Missing subjectId" }, { status: 400 });

    await dbConnect();
    const comments = await Comment.find({ subject: subjectId })
        .populate("user", "name image")
        .sort({ createdAt: -1 })
        .lean();

    return NextResponse.json(comments);
}

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { subjectId, content } = await req.json();
        await dbConnect();

        const comment = await Comment.create({
            user: session.user.id,
            subject: subjectId,
            content
        });

        // Populate user for immediate return
        await comment.populate("user", "name image");

        return NextResponse.json(comment, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Failed to post comment" }, { status: 500 });
    }
}
