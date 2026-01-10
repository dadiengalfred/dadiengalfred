"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import BookingModal from "@/components/booking/BookingModal";

interface BookingContextType {
    openBooking: () => void;
    closeBooking: () => void;
    isBookingOpen: boolean;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    // You can make this dynamic or load from env if needed
    const CAL_LINK = "alfred-gabriel-bmf63u/30min"; // Updated from user screenshot

    const openBooking = () => setIsBookingOpen(true);
    const closeBooking = () => setIsBookingOpen(false);

    return (
        <BookingContext.Provider value={{ openBooking, closeBooking, isBookingOpen }}>
            {children}
            <BookingModal
                isOpen={isBookingOpen}
                onClose={closeBooking}
                calLink={CAL_LINK}
            />
        </BookingContext.Provider>
    );
};

export const useBooking = () => {
    const context = useContext(BookingContext);
    if (context === undefined) {
        throw new Error("useBooking must be used within a BookingProvider");
    }
    return context;
};
