"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Github, Globe } from "lucide-react";
import { Project } from "@/utils/types.utils";
import { ProjectModal } from "./ProjectModal";

const Projects = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [visibleProjects, setVisibleProjects] = useState(6);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await fetch("/api/projects");
                const data = await res.json();
                if (data.success) {
                    // Map database fields to Project interface
                    const mappedProjects = data.data.map((p: Project) => ({
                        ...p,
                        image: p.imageUrl || p.image, // Handle both cases
                        liveUrl: p.liveUrl || p.link,
                        techStack: p.techStack || p.tags || [], // Handle tags fallback
                    }));
                    setProjects(mappedProjects);
                }
            } catch (error) {
                console.error("Failed to fetch projects:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    const showMoreProjects = () => {
        setVisibleProjects((prev) => prev + 6);
    };

    const trackProjectClick = (project: Project, destination: "details" | "live" | "source") => {
        if (project._id) {
            void fetch("/api/analytics/click", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ projectId: project._id, destination }),
                keepalive: true,
            }).catch(err => console.error("Failed to track click", err));
        }
    };

    const handleProjectClick = (project: Project) => {
        setSelectedProject(project);
        trackProjectClick(project, "details");
    };

    return (
        <>
            <section id="projects" className="py-20 md:py-32 bg-gradient-to-br from-slate-100 via-slate-100 to-indigo-100 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950 relative overflow-hidden transition-colors duration-300">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/3 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 dark:from-indigo-600/20 dark:to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/3 -left-40 w-96 h-96 bg-gradient-to-tr from-blue-400/10 to-cyan-400/10 dark:from-blue-600/20 dark:to-cyan-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col items-center justify-center text-center mb-16 gap-6">
                        <div className="max-w-3xl">
                            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                                Featured <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
                            </h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mb-6 mx-auto"></div>
                            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed">
                                A selection of projects where I&apos;ve architected solutions, optimized performance, and delivered business value.
                            </p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
                        </div>
                    ) : (
                        <>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {projects.slice(0, visibleProjects).map((project, index) => (
                                    <div
                                        key={project._id}
                                        onClick={() => handleProjectClick(project)}
                                        className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col h-full cursor-pointer transform hover:-translate-y-2"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <div className="relative h-56 overflow-hidden">
                                            {project.image ? (
                                                <Image
                                                    src={project.image}
                                                    alt={project.title}
                                                    fill
                                                    className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                                                    <span className="text-4xl font-bold text-indigo-300">
                                                        {project.title.charAt(0)}
                                                    </span>
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-6">
                                                <span className="text-white font-medium flex items-center gap-2">
                                                    View Details <ArrowRight size={16} />
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-8 flex flex-col flex-grow">
                                            <div className="flex justify-between items-start mb-4">
                                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate pr-4">
                                                    {project.title}
                                                </h3>
                                                <div className="flex gap-2 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                                                    {project.liveUrl && (
                                                        <a
                                                            href={project.liveUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            onClick={() => trackProjectClick(project, "live")}
                                                            className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                                            title="Live Site"
                                                        >
                                                            <Globe size={18} />
                                                        </a>
                                                    )}
                                                    {project.githubUrl && (
                                                        <a
                                                            href={project.githubUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            onClick={() => trackProjectClick(project, "source")}
                                                            className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                                            title="GitHub Repo"
                                                        >
                                                            <Github size={18} />
                                                        </a>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="relative mb-6 flex-grow">
                                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-2">
                                                    {project.description}
                                                </p>
                                                <span
                                                    className="mt-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm inline-block group-hover:underline"
                                                >
                                                    Read More...
                                                </span>
                                            </div>

                                            <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-gray-100 dark:border-gray-700">
                                                {(project.techStack || []).slice(0, 3).map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-full"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                                {(project.techStack || []).length > 3 && (
                                                    <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-xs font-medium rounded-full">
                                                        +{(project.techStack || []).length - 3} more
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {visibleProjects < projects.length && (
                                <div className="mt-16 text-center">
                                    <button
                                        onClick={showMoreProjects}
                                        className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 px-8 py-4 rounded-xl font-semibold transition-all hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        View More Projects
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>

            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                onTrackClick={trackProjectClick}
            />
        </>
    );
};

export default Projects;
