"use client";

import { useEffect, useState } from "react";
import VideoPlayer from "@/components/VideoPlayer";
import { useParams } from "next/navigation";
import Image from "next/image";
import CommentsSection from "@/components/CommentsSection";

export default function SubjectDetail() {
    const { id } = useParams();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [subject, setSubject] = useState<any>(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [students, setStudents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Determine subject ID from params
        // If id is string array, take first. Use params directly as it's client component
        // Actually standard params in page component are passed as props, but useParams hook works too.
        if (!id) return;

        // Fetch Subject Details
        // TODO: Need API to fetch single subject. Using mock for now if fetching list not optimal
        // Or reuse /api/subjects and filter? No, better to have /api/subjects/[id]
        // For now, I'll mock the subject data or assume /api/subjects/[id] exists.
        // I haven't implemented /api/subjects/[id] yet. I will implement it.

        const fetchMethods = async () => {
            // Fetch Subject
            const subRes = await fetch(`/api/subjects/${id}`);
            if (subRes.ok) {
                setSubject(await subRes.json());
            }

            // Fetch Enrolled Students
            const stuRes = await fetch(`/api/subjects/${id}/students`);
            if (stuRes.ok) {
                setStudents(await stuRes.json());
            }
            setLoading(false);
        };

        fetchMethods();
    }, [id]);

    if (loading) return <div className="p-8 text-center">Loading Content...</div>;
    if (!subject) return <div className="p-8 text-center">Subject not found</div>;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black p-4 md:p-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Main Content: Video & Title */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-black rounded-2xl overflow-hidden shadow-2xl">
                        {subject.playbackId ? (
                            <VideoPlayer
                                playbackId={subject.playbackId}
                                subjectId={subject._id}
                                title={subject.title}
                            />
                        ) : (
                            <div className="aspect-video bg-gray-900 flex items-center justify-center text-gray-500">
                                No Video Available
                            </div>
                        )}
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{subject.title}</h1>
                        <p className="text-gray-600 dark:text-gray-300">{subject.description}</p>
                    </div>

                    {/* Discussion / Comments */}
                    <CommentsSection subjectId={id as string} />
                </div>

                {/* Sidebar: Teacher & Classmates */}
                <div className="space-y-6">
                    {/* Teacher Card */}
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">Instructor</h3>
                        <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden">
                                <Image
                                    src={subject.teacher?.image || "/placeholder-avatar.jpg"}
                                    alt={subject.teacher?.name || "Teacher"}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 dark:text-white">{subject.teacher?.name}</p>
                                <p className="text-xs text-green-500 font-medium">
                                    {/* Live status check? */}
                                    Live Now
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Classmates / Peer Visibility */}
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
                            Classmates ({students.length})
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                            {students.map((student: any) => (
                                <div key={student._id} className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white dark:border-gray-800 tooltip" title={student.name}>
                                    <Image
                                        src={student.image || "/placeholder-avatar.jpg"}
                                        alt={student.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                            {students.length === 0 && <p className="text-sm text-gray-400">Be the first to join!</p>}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
