"use client";

import { useEffect, useState } from "react";
import {
    Mail,
    Trash2,
    Clock,
    CheckCircle,
    MessageSquare
} from "lucide-react";

interface ContactMessage {
    _id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: "read" | "unread";
    createdAt: string;
}

export default function MessagesPage() {
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const res = await fetch("/api/admin/contacts");
            const data = await res.json();
            if (data.success) {
                setMessages(data.data);
            }
        } catch (error) {
            console.error("Failed to fetch messages:", error);
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (id: string) => {
        setActionLoading(id);
        try {
            const res = await fetch(`/api/admin/contacts/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "read" }),
            });
            if (res.ok) {
                setMessages(messages.map(m => m._id === id ? { ...m, status: "read" } : m));
            }
        } catch (error) {
            console.error("Failed to update status:", error);
        } finally {
            setActionLoading(null);
        }
    };

    const deleteMessage = async (id: string) => {
        if (!confirm("Are you sure you want to delete this message?")) return;
        setActionLoading(id);
        try {
            const res = await fetch(`/api/admin/contacts/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setMessages(messages.filter(m => m._id !== id));
            }
        } catch (error) {
            console.error("Failed to delete message:", error);
        } finally {
            setActionLoading(null);
        }
    };

    if (loading) {
        return <div className="p-8 text-center text-gray-400">Loading messages...</div>;
    }

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Messages</h1>
                    <p className="text-gray-400">View and manage contact form submissions.</p>
                </div>
                <div className="bg-[#1A1D24] px-4 py-2 rounded-lg border border-white/5 text-sm text-gray-400">
                    Total: <span className="text-white font-bold ml-1">{messages.length}</span>
                </div>
            </div>

            <div className="space-y-4">
                {messages.map((msg) => (
                    <div
                        key={msg._id}
                        className={`bg-[#1A1D24] rounded-xl border p-6 hover:border-white/10 transition-colors ${msg.status === 'unread' ? 'border-indigo-500/50 bg-indigo-500/5' : 'border-white/5'}`}
                    >
                        <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
                            <div className="flex-1 space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold uppercase ${msg.status === 'unread' ? 'bg-indigo-500 text-white' : 'bg-gray-700 text-gray-400'}`}>
                                        {msg.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white leading-none mb-1 flex items-center gap-2">
                                            {msg.name}
                                            {msg.status === 'unread' && <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />}
                                        </h3>
                                        <div className="flex items-center gap-4 text-sm text-gray-400">
                                            <div className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors cursor-pointer" title="Copy Email">
                                                <Mail size={14} />
                                                {msg.email}
                                            </div>
                                            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                                            <div className="flex items-center gap-1.5">
                                                <Clock size={14} />
                                                {new Date(msg.createdAt).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pl-16 space-y-3">
                                    <h4 className="text-white font-medium">{msg.subject}</h4>
                                    <div className="bg-[#0F1115] rounded-lg p-4 text-gray-300 text-sm leading-relaxed border border-white/5 whitespace-pre-wrap">
                                        {msg.message}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                                <div className="flex items-center gap-2 mt-2">
                                    {msg.status === 'unread' && (
                                        <button
                                            onClick={() => markAsRead(msg._id)}
                                            disabled={actionLoading === msg._id}
                                            className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20 transition-all hover:scale-105"
                                            title="Mark as Read"
                                        >
                                            <CheckCircle size={18} />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deleteMessage(msg._id)}
                                        disabled={actionLoading === msg._id}
                                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all hover:scale-105"
                                        title="Delete Message"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {messages.length === 0 && (
                    <div className="text-center py-20 bg-[#1A1D24] rounded-xl border border-white/5 border-dashed">
                        <div className="w-16 h-16 rounded-full bg-[#0F1115] flex items-center justify-center mx-auto mb-4 text-gray-500">
                            <MessageSquare size={24} />
                        </div>
                        <h3 className="text-white font-medium mb-1">No messages found</h3>
                        <p className="text-gray-400 text-sm">Contact form submissions will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
