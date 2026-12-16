import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Only teachers/admin can toggle live status
    if (session.user.role !== "teacher" && session.user.role !== "admin") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    try {
        const { status } = await req.json(); // 'live' or 'offline'
        await dbConnect();

        await User.findByIdAndUpdate(session.user.id, { status });

        return NextResponse.json({ status: "updated" });
    } catch {
        return NextResponse.json({ error: "Failed to update status" }, { status: 500 });
    }
}
