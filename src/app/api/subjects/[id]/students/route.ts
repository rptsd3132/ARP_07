import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Enrollment from "@/models/Enrollment";


export async function GET(req: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        // Fetch enrollments for subject, populate user details (name, avatar, status)
        const enrollments = await Enrollment.find({ subject: params.id })
            .populate("user", "name image status")
            .select("user")
            .limit(12) // Show "12 others"
            .lean();

        const students = enrollments
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            .map((e: { user: any }) => e.user)
            .filter(user => user !== null); // Filter out any nulls if user deleted

        return NextResponse.json(students);
    } catch {
        return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 });
    }
}
