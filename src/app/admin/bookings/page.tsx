"use client";

import { useEffect, useState } from "react";
import {
    Calendar,
    Mail,
    CheckCircle,
    XCircle,
    Trash2,
    Clock
} from "lucide-react";

interface Booking {
    _id: string;
    name: string;
    email: string;
    service?: string;
    requestedDate?: string;
    message: string;
    status: "pending" | "confirmed" | "completed" | "cancelled";
    createdAt: string;
}

export default function BookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const res = await fetch("/api/admin/bookings");
            const data = await res.json();
            if (data.success) {
                setBookings(data.data);
            }
        } catch (error) {
            console.error("Failed to fetch bookings:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id: string, newStatus: string) => {
        setActionLoading(id);
        try {
            const res = await fetch(`/api/admin/bookings/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });
            if (res.ok) {
                setBookings(bookings.map(b => b._id === id ? { ...b, status: newStatus as any } : b));
            }
        } catch (error) {
            console.error("Failed to update status:", error);
        } finally {
            setActionLoading(null);
        }
    };

    const deleteBooking = async (id: string) => {
        if (!confirm("Are you sure you want to delete this booking?")) return;
        setActionLoading(id);
        try {
            const res = await fetch(`/api/admin/bookings/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setBookings(bookings.filter(b => b._id !== id));
            }
        } catch (error) {
            console.error("Failed to delete booking:", error);
        } finally {
            setActionLoading(null);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "confirmed": return "bg-green-500/20 text-green-400 border-green-500/20";
            case "completed": return "bg-blue-500/20 text-blue-400 border-blue-500/20";
            case "cancelled": return "bg-red-500/20 text-red-400 border-red-500/20";
            default: return "bg-yellow-500/20 text-yellow-400 border-yellow-500/20";
        }
    };

    if (loading) {
        return <div className="p-8 text-center text-gray-400">Loading bookings...</div>;
    }

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Bookings & Inquiries</h1>
                    <p className="text-gray-400">Manage client bookings and messages.</p>
                </div>
                <div className="bg-[#1A1D24] px-4 py-2 rounded-lg border border-white/5 text-sm text-gray-400">
                    Total: <span className="text-white font-bold ml-1">{bookings.length}</span>
                </div>
            </div>

            <div className="space-y-4">
                {bookings.map((booking) => (
                    <div
                        key={booking._id}
                        className="bg-[#1A1D24] rounded-xl border border-white/5 p-6 hover:border-white/10 transition-colors"
                    >
                        <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
                            {/* Client Info */}
                            <div className="flex-1 space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 font-bold text-xl uppercase">
                                        {booking.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white leading-none mb-1">{booking.name}</h3>
                                        <div className="flex items-center gap-4 text-sm text-gray-400">
                                            <div className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors cursor-pointer" title="Copy Email">
                                                <Mail size={14} />
                                                {booking.email}
                                            </div>
                                            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                                            <div className="flex items-center gap-1.5">
                                                <Clock size={14} />
                                                {new Date(booking.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pl-16 space-y-3">
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {booking.service && (
                                            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-medium">
                                                {booking.service}
                                            </span>
                                        )}
                                        {booking.requestedDate && (
                                            <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-medium flex items-center gap-1.5">
                                                <Calendar size={12} />
                                                Requested: {new Date(booking.requestedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </span>
                                        )}
                                    </div>
                                    <div className="bg-[#0F1115] rounded-lg p-4 text-gray-300 text-sm leading-relaxed border border-white/5">
                                        {booking.message}
                                    </div>
                                </div>
                            </div>

                            {/* Status & Actions */}
                            <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                                <div className={`px-3 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${getStatusColor(booking.status)}`}>
                                    <div className={`w-1.5 h-1.5 rounded-full ${booking.status === 'pending' ? 'animate-pulse bg-current' : 'bg-current'}`} />
                                    {booking.status}
                                </div>

                                <div className="flex items-center gap-2 mt-2">
                                    {booking.status === 'pending' && (
                                        <button
                                            onClick={() => updateStatus(booking._id, "confirmed")}
                                            disabled={actionLoading === booking._id}
                                            className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20 transition-all hover:scale-105"
                                            title="Confirm Booking"
                                        >
                                            <CheckCircle size={18} />
                                        </button>
                                    )}
                                    {booking.status === 'confirmed' && (
                                        <button
                                            onClick={() => updateStatus(booking._id, "completed")}
                                            disabled={actionLoading === booking._id}
                                            className="p-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20 transition-all hover:scale-105"
                                            title="Mark Completed"
                                        >
                                            <CheckCircle size={18} />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => updateStatus(booking._id, "cancelled")}
                                        disabled={actionLoading === booking._id}
                                        className="p-2 rounded-lg bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 border border-orange-500/20 transition-all hover:scale-105"
                                        title="Cancel Booking"
                                    >
                                        <XCircle size={18} />
                                    </button>
                                    <button
                                        onClick={() => deleteBooking(booking._id)}
                                        disabled={actionLoading === booking._id}
                                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all hover:scale-105"
                                        title="Delete Booking"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {bookings.length === 0 && (
                    <div className="text-center py-20 bg-[#1A1D24] rounded-xl border border-white/5 border-dashed">
                        <div className="w-16 h-16 rounded-full bg-[#0F1115] flex items-center justify-center mx-auto mb-4 text-gray-500">
                            <Calendar size={24} />
                        </div>
                        <h3 className="text-white font-medium mb-1">No bookings found</h3>
                        <p className="text-gray-400 text-sm">When clients book a session, they will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
