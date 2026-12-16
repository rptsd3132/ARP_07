"use client";

import { motion } from "framer-motion";
import { Heart, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";

interface SubjectProps {
    id: string;
    title: string;
    thumbnailUrl: string;
    teacherName: string;
    teacherAvatar: string;
    enrolledCount: number;
    progress: number;
    isFavorite: boolean;
}

export default function SubjectCard({
    id,
    title,
    thumbnailUrl,
    teacherName,
    teacherAvatar,
    enrolledCount,
    progress,
    isFavorite: initialFavorite,
}: SubjectProps) {
    const [isFavorite, setIsFavorite] = useState(initialFavorite);

    const toggleFavorite = () => {
        setIsFavorite(!isFavorite);
        // TODO: API call to update favorite status
    };

    return (
        <Link href={`/subjects/${id}`}>
            <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group overflow-hidden rounded-2xl shadow-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
            >
                {/* Thumbnail with Gradient Overlay */}
                <div className="relative h-48 w-full">
                    <Image
                        src={thumbnailUrl || "/placeholder-course.jpg"}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80" />

                    {/* Glassmorphic Badge for Enrolled Students */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/10 text-xs text-white font-medium">
                        <Users className="w-3 h-3" />
                        <span>{enrolledCount} enrolled</span>
                    </div>

                    {/* Favorite Button */}
                    <button
                        onClick={toggleFavorite}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/20 backdrop-blur-md hover:bg-white/20 transition-colors"
                    >
                        <motion.div
                            initial={false}
                            animate={{ scale: isFavorite ? 1.2 : 1 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                            <Heart
                                className={clsx(
                                    "w-5 h-5 transition-colors",
                                    isFavorite ? "fill-red-500 text-red-500" : "text-white"
                                )}
                            />
                        </motion.div>
                    </button>
                </div>

                {/* Content */}
                <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1">
                            {title}
                        </h3>

                        {/* Progress Ring (Mini) */}
                        <div className="relative w-8 h-8 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="16"
                                    cy="16"
                                    r="14"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    fill="transparent"
                                    className="text-gray-200 dark:text-gray-700"
                                />
                                <motion.circle
                                    cx="16"
                                    cy="16"
                                    r="14"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    fill="transparent"
                                    className="text-green-500"
                                    strokeDasharray="88"
                                    strokeDashoffset={88 - (88 * progress) / 100}
                                    initial={{ strokeDashoffset: 88 }}
                                    animate={{ strokeDashoffset: 88 - (88 * progress) / 100 }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                />
                            </svg>
                            <span className="absolute text-[10px] font-bold text-gray-700 dark:text-gray-300">
                                {progress}%
                            </span>
                        </div>
                    </div>

                    {/* Teacher Info */}
                    <div className="flex items-center gap-2 mt-3">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gray-200">
                            <Image
                                src={teacherAvatar || "/placeholder-avatar.jpg"}
                                alt={teacherName}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                            {teacherName}
                        </span>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
