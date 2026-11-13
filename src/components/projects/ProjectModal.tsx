import { X, Github, Globe } from "lucide-react";
import Image from "next/image";
import { Project } from "@/utils/types.utils";

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
    onTrackClick: (project: Project, destination: "live" | "source") => void;
}

export const ProjectModal = ({ project, isOpen, onClose, onTrackClick }: ProjectModalProps) => {
    if (!isOpen || !project) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            ></div>

            <div className="relative bg-white dark:bg-gray-900 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-up border border-gray-200 dark:border-gray-800">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors z-10"
                >
                    <X size={24} />
                </button>

                <div className="relative h-64 md:h-96 w-full">
                    {project.image ? (
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                            <span className="text-4xl font-bold text-white opacity-20">{project.title}</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 md:left-10 right-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 break-words">{project.title}</h2>
                        <div className="flex flex-wrap gap-2">
                            {(project.techStack || []).map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-sm rounded-full border border-white/10"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-6 md:p-10 space-y-8">
                    <div className="prose dark:prose-invert max-w-none">
                        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">About the Project</h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                            {project.description}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                        {/* Fallback to 'link' if 'liveUrl' is missing */}
                        {(project.liveUrl || project.link) && (
                            <a
                                href={project.liveUrl || project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => onTrackClick(project, "live")}
                                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-colors"
                            >
                                <Globe size={20} />
                                View Live Site
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => onTrackClick(project, "source")}
                                className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-semibold transition-colors"
                            >
                                <Github size={20} />
                                View Source
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
