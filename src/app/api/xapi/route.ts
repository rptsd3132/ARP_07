import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import XAPIStatement from "@/models/XAPIStatement";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { verb, object, userId } = await req.json();

        await dbConnect();

        // Construct xAPI statement
        const statement = {
            actor: userId,
            verb: {
                id: `http://adlnet.gov/expapi/verbs/${verb}`,
                display: { "en-US": verb }
            },
            object: {
                id: object, // Database ID of subject or Video URL
                definition: { type: "Video" }
            }
        };

        const savedStatement = await XAPIStatement.create(statement);

        return NextResponse.json(savedStatement, { status: 201 });
    } catch (error) {
        console.error("xAPI Error:", error);
        return NextResponse.json({ error: "Failed to store statement" }, { status: 500 });
    }
}
