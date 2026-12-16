"use client";

import { useEffect, useState } from "react";
import SubjectCard from "@/components/SubjectCard";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";

export default function Dashboard() {
    const { data: session } = useSession();
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/subjects")
            .then((res) => {
                if (res.ok) return res.json();
                return [];
            })
            .then((data) => {
                setSubjects(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black p-8">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Welcome back, {session?.user?.name || "Learner"}
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400">Here&apos;s what&apos;s happening in your courses today.</p>
                </div>
                <div className="flex items-center gap-4">
                    {/* Simple Avatar Placeholder */}
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                        {(session?.user?.name || "U").charAt(0).toUpperCase()}
                    </div>
                </div>
            </header>

            {/* Bento Grid Layout */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[300px]"
            >
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {subjects.map((subject: any, index) => (
                    <div
                        key={subject._id}
                        className={index === 0 || index === 3 ? "md:col-span-2" : ""}
                    >
                        <div className="h-full">
                            <SubjectCard
                                id={subject._id}
                                title={subject.title}
                                thumbnailUrl={subject.thumbnailUrl}
                                teacherName={subject.teacher?.name || "Instructor"}
                                teacherAvatar={subject.teacher?.image}
                                enrolledCount={Math.floor(Math.random() * 50) + 10} // Mock data
                                progress={Math.floor(Math.random() * 100)}      // Mock data
                                isFavorite={false}
                            />
                        </div>
                    </div>
                ))}

                {subjects.length === 0 && (
                    <div className="col-span-full text-center py-20 text-gray-500">
                        <p>No subjects found. An admin needs to create some courses.</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
