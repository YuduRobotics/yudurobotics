"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import FloatingWhatsApp from "./floating-whatsapp";
import { fabClass } from "./fab";

const SCROLL_THRESHOLD = 350;

const ScrollTopButton = ({ visible }: { visible: boolean }) => (
  <div
    aria-hidden={!visible}
    className={cn(
      "grid transition-all duration-300 ease-out motion-reduce:transition-none",
      visible
        ? "grid-rows-[1fr] opacity-100 translate-y-0"
        : "grid-rows-[0fr] opacity-0 translate-y-2 pointer-events-none",
    )}
  >
    <div className="overflow-visible min-h-0">
      <button
        type="button"
        tabIndex={visible ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        title="Scroll to top"
        className={cn(
          fabClass,
          "mt-3 bg-white text-gray-900 ring-1 ring-black/10 shadow-lg shadow-black/15",
          !visible && "invisible",
        )}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  </div>
);

const FloatingActions = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShowScrollTop(window.scrollY > SCROLL_THRESHOLD);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-5 z-50 flex flex-col items-center">
      <FloatingWhatsApp />
      <ScrollTopButton visible={showScrollTop} />
    </div>
  );
};

export default FloatingActions;
