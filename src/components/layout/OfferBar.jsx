import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const offers = [
    <>
        Free Express Shipping on orders over{" "}
        <span className="font-bold text-golden">₹999</span>
    </>,
    <>
        Get <span className="font-bold text-golden">20% OFF</span>{" "}
        Use Code <span className="font-bold text-golden">STEP20</span>
    </>,
    <>
        Buy 2 Pairs & Get{" "}
        <span className="font-bold text-golden">Extra 10% OFF</span>
    </>,
];

export default function OfferBar() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % offers.length);
        }, 3000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="border-b border-white/10 bg-royal-blue-dark px-4 py-2 text-center text-xs font-medium text-white">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                >
                    {offers[current]}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}