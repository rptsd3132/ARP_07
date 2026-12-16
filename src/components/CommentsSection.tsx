"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";

export default function CommentsSection({ subjectId }: { subjectId: string }) {
    const { data: session } = useSession();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [comments, setComments] = useState<any[]>([]);
    const [newComment, setNewComment] = useState("");

    useEffect(() => {
        fetch(`/api/comments?subjectId=${subjectId}`)
            .then(res => {
                if (res.ok) return res.json();
                return [];
            })
            .then(data => setComments(Array.isArray(data) ? data : []))
            .catch(() => setComments([]));
    }, [subjectId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const res = await fetch("/api/comments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ subjectId, content: newComment }),
        });

        if (res.ok) {
            const savedComment = await res.json();
            setComments([savedComment, ...comments]);
            setNewComment("");
        }
    };

    return (
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">Discussion Board</h3>

            {/* Input */}
            <form onSubmit={handleSubmit} className="mb-6 flex gap-3">
                <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Ask a question or share a thought..."
                    className="flex-1 border p-2 rounded-lg dark:bg-gray-800 dark:border-gray-700 bg-gray-50 text-black dark:text-white"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
                    disabled={!newComment.trim() || !session}
                >
                    Post
                </button>
            </form>

            {/* List */}
            <div className="space-y-4 max-h-[400px] overflow-y-auto">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {comments.map((comment: any) => (
                    <div key={comment._id} className="flex gap-3">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-gray-200">
                            <Image src={comment.user?.image || "/placeholder-avatar.jpg"} alt="User" fill className="object-cover" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-gray-900 dark:text-white">{comment.user?.name || "Unknown"}</p>
                                <span className="text-xs text-gray-400">{new Date(comment.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{comment.content}</p>
                        </div>
                    </div>
                ))}
                {comments.length === 0 && <p className="text-sm text-gray-400 italic">No comments yet. Be the first!</p>}
            </div>
        </div>
    );
}
