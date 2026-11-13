"use client";

import { useEffect, useState, useRef } from "react";
import {
    Trash2,
    MessageSquare,
    Search,
    Send,
    ArrowLeft
} from "lucide-react";

interface Reply {
    sender: "admin" | "user";
    message: string;
    createdAt: string;
}

interface ContactMessage {
    _id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: "read" | "unread";
    createdAt: string;
    replies?: Reply[];
}

// Helper component for highlighting text
const HighlightText = ({ text, highlight }: { text: string, highlight: string }) => {
    if (!highlight.trim()) return <span>{text}</span>;

    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
        <span>
            {parts.map((part, i) =>
                part.toLowerCase() === highlight.toLowerCase() ? (
                    <span key={i} className="bg-indigo-500/50 text-white font-bold px-0.5 rounded shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all duration-300">
                        {part}
                    </span>
                ) : (
                    <span key={i}>{part}</span>
                )
            )}
        </span>
    );
};

export default function MessagesPage() {
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [replyText, setReplyText] = useState("");
    const [sending, setSending] = useState(false);
    const [searchQuery, setSearchQuery] = useState(""); // Search state
    const scrollRef = useRef<HTMLDivElement>(null);

    // Computed: selected message object
    const selectedMessage = messages.find(m => m._id === selectedId);

    // Filtered messages based on search query
    const filteredMessages = messages.filter(msg => {
        const query = searchQuery.toLowerCase();
        return (
            msg.name.toLowerCase().includes(query) ||
            msg.email.toLowerCase().includes(query) ||
            msg.subject.toLowerCase().includes(query) ||
            msg.message.toLowerCase().includes(query)
        );
    });

    useEffect(() => {
        fetchMessages();
    }, []);

    useEffect(() => {
        // Scroll to bottom when selected message or its replies change
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [selectedMessage?.replies, selectedId]);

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

    const selectMessage = async (message: ContactMessage) => {
        setSelectedId(message._id);
        if (message.status !== "unread") return;

        setMessages(prev => prev.map(item => item._id === message._id ? { ...item, status: "read" } : item));
        try {
            const response = await fetch(`/api/admin/contacts/${message._id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "read" }),
            });
            if (!response.ok) throw new Error("Failed to mark message as read");
            window.dispatchEvent(new Event("admin:notifications-changed"));
        } catch (error) {
            console.error(error);
            setMessages(prev => prev.map(item => item._id === message._id ? { ...item, status: "unread" } : item));
        }
    };

    const handleSendReply = async () => {
        if (!replyText.trim() || !selectedId) return;

        setSending(true);
        try {
            const res = await fetch(`/api/admin/contacts/${selectedId}/reply`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: replyText })
            });

            const data = await res.json();

            if (data.success) {
                // Update local state with the updated contact from server (which has the new reply)
                setMessages(prev => prev.map(m => m._id === selectedId ? data.data : m));
                setReplyText("");
            } else {
                alert("Failed to send reply");
            }
        } catch (error) {
            console.error("Failed to reply:", error);
            alert("Error sending reply");
        } finally {
            setSending(false);
        }
    };

    const deleteMessage = async (id: string, e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (!confirm("Are you sure you want to delete this conversation?")) return;

        try {
            const res = await fetch(`/api/admin/contacts/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setMessages(messages.filter(m => m._id !== id));
                if (selectedId === id) setSelectedId(null);
            }
        } catch (error) {
            console.error("Failed to delete message:", error);
        }
    };


    if (loading) {
        return <div className="p-8 text-center text-gray-400">Loading messages...</div>;
    }

    return (
        <div className="flex h-[calc(100vh-2rem)] max-h-[900px] max-w-7xl mx-auto rounded-2xl overflow-hidden border border-white/5 bg-[#0F1115] shadow-2xl">

            {/* LEFT SIDEBAR: Conversation List */}
            <div className={`w-full md:w-80 lg:w-96 flex flex-col border-r border-white/5 bg-[#14171F] ${selectedId ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-4 border-b border-white/5">
                    <h2 className="text-xl font-bold text-white mb-4">Messages</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#0F1115] border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm text-gray-300 focus:outline-none focus:border-indigo-500/50"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {filteredMessages.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <MessageSquare className="mx-auto mb-2 opacity-50" />
                            {messages.length === 0 ? "No messages yet" : "No messages match your search"}
                        </div>
                    ) : (
                        filteredMessages.map(msg => (
                            <div
                                key={msg._id}
                                onClick={() => void selectMessage(msg)}
                                className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors ${selectedId === msg._id ? 'bg-white/5' : ''}`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <div>
                                        <h3 className={`font-medium ${msg.status === 'unread' ? 'text-white' : 'text-gray-400'}`}>
                                            <HighlightText text={msg.name} highlight={searchQuery} />
                                        </h3>
                                        <p className="text-xs text-gray-500"><HighlightText text={msg.email} highlight={searchQuery} /></p>
                                    </div>
                                    <span className="text-xs text-gray-600">
                                        {new Date(msg.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <p className={`text-sm truncate mb-1 ${msg.status === 'unread' ? 'text-gray-300 font-medium' : 'text-gray-500'}`}>
                                    <HighlightText text={msg.subject} highlight={searchQuery} />
                                </p>
                                <p className="text-xs text-gray-600 truncate">
                                    <HighlightText text={msg.message} highlight={searchQuery} />
                                </p>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* RIGHT MAIN AREA: Chat Window */}
            <div className={`flex-1 flex flex-col bg-[#0F1115] ${!selectedId ? 'hidden md:flex' : 'flex'}`}>
                {selectedId && selectedMessage ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#14171F]">
                            <div className="flex items-center gap-3">
                                <button onClick={() => setSelectedId(null)} className="md:hidden text-gray-400 hover:text-white">
                                    <ArrowLeft size={20} />
                                </button>
                                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold uppercase">
                                    {selectedMessage.name.charAt(0)}
                                </div>
                                <div>
                                    <h2 className="font-bold text-white text-sm">{selectedMessage.name}</h2>
                                    <p className="text-xs text-gray-400">{selectedMessage.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {/* <button className="p-2 hover:bg-white/5 rounded-lg text-gray-400"><CheckCircle size={18} /></button> */}
                                <button
                                    onClick={(e) => deleteMessage(selectedMessage._id, e)}
                                    className="p-2 hover:bg-red-500/10 hover:text-red-400 rounded-lg text-gray-400 transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-dots-pattern" ref={scrollRef}>
                            {/* Original Message */}
                            <div className="flex justify-start">
                                <div className="max-w-[80%]">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs text-gray-400">{selectedMessage.name} <span className="text-gray-600">&lt;{selectedMessage.email}&gt;</span></span>
                                        <span className="text-[10px] text-gray-600">{new Date(selectedMessage.createdAt).toLocaleString()}</span>
                                    </div>
                                    <div className="bg-[#1F2937] text-gray-200 px-4 py-3 rounded-2xl rounded-tl-none border border-white/5">
                                        <div className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">{selectedMessage.subject}</div>
                                        <div className="whitespace-pre-wrap text-sm leading-relaxed">{selectedMessage.message}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Replies */}
                            {selectedMessage.replies?.map((reply, i) => (
                                <div key={i} className={`flex ${reply.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] ${reply.sender === 'admin' ? 'items-end' : 'items-start'} flex flex-col`}>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs text-gray-400">{reply.sender === 'admin' ? 'You' : selectedMessage.name}</span>
                                            <span className="text-[10px] text-gray-600">{new Date(reply.createdAt).toLocaleString()}</span>
                                        </div>
                                        <div className={`px-4 py-3 rounded-2xl border text-sm leading-relaxed whitespace-pre-wrap
                                    ${reply.sender === 'admin'
                                                ? 'bg-indigo-600 text-white rounded-tr-none border-indigo-500'
                                                : 'bg-[#1F2937] text-gray-200 rounded-tl-none border-white/5'}
                                `}>
                                            {reply.message}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-white/5 bg-[#14171F]">
                            <div className="flex items-end gap-2 bg-[#0F1115] border border-white/10 rounded-xl p-2 focus-within:border-indigo-500/50 transition-colors">
                                <textarea
                                    value={replyText}
                                    onChange={(e) => setReplyText(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSendReply();
                                        }
                                    }}
                                    placeholder="Type your reply..."
                                    className="w-full bg-transparent text-white text-sm resize-none focus:outline-none p-2 max-h-32 custom-scrollbar"
                                    rows={1}
                                />
                                <button
                                    onClick={handleSendReply}
                                    disabled={!replyText.trim() || sending}
                                    className={`p-2 rounded-lg transition-all ${replyText.trim() && !sending
                                        ? 'bg-indigo-500 text-white hover:bg-indigo-600'
                                        : 'bg-white/5 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                            <div className="text-center mt-2">
                                <span className="text-[10px] text-gray-600">Reply will be sent via email to {selectedMessage.email}</span>
                            </div>
                        </div>

                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                        <div className="w-16 h-16 bg-[#1A1D24] rounded-full flex items-center justify-center mb-4">
                            <MessageSquare size={32} className="opacity-50" />
                        </div>
                        <p>Select a conversation to start chatting</p>
                    </div>
                )}
            </div>
        </div>
    );
}
