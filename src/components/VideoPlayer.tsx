"use client";

import MuxPlayer from "@mux/mux-player-react";
import { useRef } from "react";
import { useSession } from "next-auth/react";

interface VideoPlayerProps {
    playbackId: string;
    subjectId: string;
    title: string;
}

export default function VideoPlayer({ playbackId, subjectId, title }: VideoPlayerProps) {
    const { data: session } = useSession();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const playerRef = useRef<any>(null);

    const sendXAPIStatement = async (verb: string) => {
        if (!session?.user) return;

        try {
            await fetch("/api/xapi", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    verb,
                    object: subjectId,
                    userId: session.user.id
                })
            });
        } catch (error) {
            console.error("Failed to send xAPI statement", error);
        }
    };

    return (
        <div className="relative group">
            <MuxPlayer
                ref={playerRef}
                playbackId={playbackId}
                metadata={{
                    video_id: subjectId,
                    video_title: title,
                    viewer_user_id: session?.user?.id,
                }}
                onPlay={() => sendXAPIStatement("played")}
                onPause={() => sendXAPIStatement("paused")}
                onEnded={() => sendXAPIStatement("completed")}
                className="w-full aspect-video rounded-xl overflow-hidden shadow-2xl"
                accentColor="#3b82f6" // Blue-500
            />
        </div>
    );
}
