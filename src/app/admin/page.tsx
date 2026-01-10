"use client";

import { useState, useRef, FormEvent, useEffect } from "react";
import { Plus, LayoutDashboard, FolderKanban, LogOut, Upload, Loader2, X, Pencil, Trash2, GripVertical } from "lucide-react";
import Image from "next/image";
import { handleSignOut } from "@/app/actions/auth";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState("projects");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [projects, setProjects] = useState<any[]>([]); // Use any for simplicity or define Project type locally
    const [loadingProjects, setLoadingProjects] = useState(true);
    const [errorProjects, setErrorProjects] = useState<string | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        link: "",
        tags: "",
    });
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const fetchProjects = async () => {
        try {
            setLoadingProjects(true);
            setErrorProjects(null);
            const res = await fetch("/api/projects");
            const data = await res.json();
            if (data.success) {
                setProjects(data.data);
            } else {
                setErrorProjects(data.error || "Failed to load projects");
            }
        } catch (error) {
            console.error("Failed to fetch projects", error);
            setErrorProjects("Failed to fetch projects");
        } finally {
            setLoadingProjects(false);
        }
    };

    // Fetch on mount
    useEffect(() => {
        fetchProjects();
    }, []);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleEdit = (project: any) => {
        setIsEditing(true);
        setEditingId(project._id);
        setFormData({
            title: project.title,
            description: project.description,
            link: project.link,
            tags: project.tags.join(", "),
        });
        setPreviewUrl(project.imageUrl);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this project?")) return;

        try {
            const res = await fetch(`/api/projects/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setProjects(projects.filter(p => p._id !== id));
            } else {
                alert("Failed to delete project");
            }
        } catch (error) {
            console.error(error);
            alert("Error deleting project");
        }
    };

    const handleDragEnd = async (result: DropResult) => {
        if (!result.destination) return;

        const items = Array.from(projects);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);

        // Optimistic update
        setProjects(items);

        // Preserve original order if API fails?
        // For simplicity, we just send the new order
        try {
            await fetch("/api/projects/reorder", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    items: items.map((item, index) => ({ _id: item._id, order: index })),
                }),
            });
        } catch (error) {
            console.error("Failed to save order", error);
            alert("Failed to save new order. Please refresh.");
        }
    };

    const resetForm = () => {
        setIsModalOpen(false);
        setIsEditing(false);
        setEditingId(null);
        setFormData({ title: "", description: "", link: "", tags: "" });
        setSelectedImage(null);
        setPreviewUrl(null);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // For create: image is required. For edit: optionally update image if selected.
        if (!isEditing && !selectedImage) {
            alert("Please select an image");
            return;
        }

        setLoading(true);

        try {
            const data = new FormData();
            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("link", formData.link);
            data.append("tags", formData.tags);
            if (selectedImage) {
                data.append("image", selectedImage);
            }

            const url = isEditing ? `/api/projects/${editingId}` : "/api/projects";
            const method = isEditing ? "PUT" : "POST";

            const res = await fetch(url, {
                method: method,
                body: data,
            });

            if (res.ok) {
                alert(isEditing ? "Project updated!" : "Project added!");
                resetForm();
                fetchProjects(); // Refresh list
            } else {
                const errorData = await res.json();
                alert(`Failed to saving project: ${errorData.error}`);
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0F1115] text-white font-sans flex overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-[#0F1115] p-6 flex flex-col hidden md:flex">
                <div className="flex items-center gap-2 mb-10">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500"></div>
                    <span className="text-xl font-bold tracking-tight">Xaiden<span className="text-indigo-400">Labs</span></span>
                </div>

                <nav className="space-y-2 flex-1">
                    <button
                        onClick={() => setActiveTab("dashboard")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === "dashboard" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <LayoutDashboard size={20} />
                        <span className="font-medium">Dashboard</span>
                    </button>
                    <button
                        onClick={() => setActiveTab("projects")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === "projects" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <FolderKanban size={20} />
                        <span className="font-medium">Projects</span>
                        <span className="ml-auto bg-indigo-500/20 text-indigo-300 text-xs px-2 py-0.5 rounded-full">Admin</span>
                    </button>
                </nav>

                <form
                    action={handleSignOut}
                    className="mt-auto"
                >
                    <button type="submit" className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 transition-colors">
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </form>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold">Portfolio Projects</h1>
                        <p className="text-gray-400 mt-1">Manage and reorder your projects (Drag & Drop)</p>
                    </div>
                    <button
                        onClick={() => { resetForm(); setIsModalOpen(true); }}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-900/20"
                    >
                        <Plus size={18} />
                        Add Project
                    </button>
                </header>

                {/* Projects Grid List */}
                {loadingProjects ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                    </div>
                ) : errorProjects ? (
                    <div className="text-center text-red-400 py-20">
                        <p>Error loading projects: {errorProjects}</p>
                        <button onClick={fetchProjects} className="mt-4 px-4 py-2 bg-red-600 rounded-md hover:bg-red-700">Retry</button>
                    </div>
                ) : projects.length === 0 ? (
                    <div className="border-2 border-dashed border-white/5 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 text-center h-[300px]">
                        <p>No projects found.</p>
                        <p className="text-sm mt-2">Click &quot;Add Project&quot; to upload your first one.</p>
                    </div>
                ) : (
                    <DragDropContext onDragEnd={handleDragEnd}>
                        <Droppable droppableId="projects-list" direction="vertical">
                            {(provided) => (
                                <div
                                    {...provided.droppableProps}
                                    ref={provided.innerRef}
                                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                                >
                                    {projects.map((project: any, index: number) => (
                                        <Draggable key={project._id} draggableId={project._id} index={index}>
                                            {(provided) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    className="bg-[#16181D] group rounded-2xl border border-white/5 overflow-hidden hover:border-indigo-500/30 transition-all duration-300 relative"
                                                >
                                                    <div className="aspect-video w-full relative overflow-hidden bg-gray-800">
                                                        <Image
                                                            src={project.imageUrl || project.image}
                                                            alt={project.title}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-[#16181D] to-transparent opacity-60"></div>

                                                        {/* Drag Handle */}
                                                        <div
                                                            {...provided.dragHandleProps}
                                                            className="absolute top-2 left-2 p-2 bg-black/50 backdrop-blur-sm rounded-lg text-white/50 hover:text-white cursor-grab active:cursor-grabbing"
                                                        >
                                                            <GripVertical size={16} />
                                                        </div>

                                                        {/* Actions */}
                                                        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button
                                                                onClick={() => handleEdit(project)}
                                                                className="p-2 bg-indigo-600/80 hover:bg-indigo-600 backdrop-blur-sm rounded-lg text-white"
                                                            >
                                                                <Pencil size={16} />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(project._id)}
                                                                className="p-2 bg-red-600/80 hover:bg-red-600 backdrop-blur-sm rounded-lg text-white"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="p-5">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <h3 className="font-bold text-lg text-white line-clamp-1">{project.title}</h3>
                                                        </div>
                                                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {(project.tags || []).map((tag: string, i: number) => (
                                                                <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-400 border border-white/5">{tag}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </DragDropContext>
                )}
            </main>

            {/* Add/Edit Project Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-[#16181D] w-full max-w-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-fade-in-up max-h-[90vh] overflow-y-auto">
                        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-white">{isEditing ? 'Edit Project' : 'Add New Project'}</h2>
                            <button onClick={resetForm} className="text-gray-400 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <form ref={formRef} onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Left: Inputs */}
                                <div className="space-y-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400">Project Title</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. E-Commerce Dashboard"
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            className="w-full bg-[#0F1115] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400">Project Link</label>
                                        <input
                                            type="url"
                                            required
                                            placeholder="https://"
                                            value={formData.link}
                                            onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                            className="w-full bg-[#0F1115] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400">Technologies (comma separated)</label>
                                        <input
                                            type="text"
                                            placeholder="React, Node.js, ..."
                                            value={formData.tags}
                                            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                            className="w-full bg-[#0F1115] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                                        />
                                    </div>
                                </div>

                                {/* Right: Description & Image */}
                                <div className="space-y-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400">Description</label>
                                        <textarea
                                            required
                                            rows={3}
                                            placeholder="Brief overview..."
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            className="w-full bg-[#0F1115] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all resize-none"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400">Project Image</label>
                                        <div
                                            className={`relative w-full aspect-video rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden
                        ${previewUrl ? 'border-indigo-500/50 bg-[#0F1115]' : 'border-white/10 hover:border-indigo-500/30 hover:bg-white/5 bg-[#0F1115]'}
                        `}
                                        >
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                            />

                                            {previewUrl ? (
                                                <div className="relative w-full h-full">
                                                    <Image
                                                        src={previewUrl}
                                                        alt="Preview"
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            ) : (
                                                <>
                                                    <Upload size={24} className="text-gray-500 mb-2" />
                                                    <span className="text-xs text-gray-500 font-medium">Click to upload image</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="px-6 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors font-medium text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-500/25 text-white font-medium text-sm transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    {loading && <Loader2 size={16} className="animate-spin" />}
                                    {loading ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Project' : 'Create Project')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
