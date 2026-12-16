import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Subject from "@/models/Subject";


export async function GET() {
    try {
        await dbConnect();
        // Fetch all subjects, populate teacher details
        const subjects = await Subject.find({}).populate("teacher", "name image").lean();
        return NextResponse.json(subjects);
    } catch {
        return NextResponse.json({ error: "Failed to fetch subjects" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    // Admin/Teacher only to create subject
    try {
        const body = await req.json();
        await dbConnect();
        const subject = await Subject.create(body);
        return NextResponse.json(subject, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Failed to create subject" }, { status: 500 });
    }
}
