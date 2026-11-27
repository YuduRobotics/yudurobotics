"use client";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import ContactFormDialog from "./contact-form-dialog";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { fabClass } from "./fab";
import { SalesContactPanel } from "./contact-actions";
import { X } from "lucide-react";
import { whatsappMessageForPath } from "@/lib/contact";

const POPUP_KEY = "whatsappPopupShown";

const readSession = (key: string) => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return "true";
  }
};

const writeSession = (key: string, value: string) => {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    return;
  }
};

const FloatingWhatsApp = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  const message = useMemo(() => whatsappMessageForPath(pathname), [pathname]);

  useEffect(() => {
    if (readSession(POPUP_KEY)) return;
    const timer = setTimeout(() => {
      setIsOpen(true);
      writeSession(POPUP_KEY, "true");
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={isOpen ? "Close contact options" : "Chat or call us"}
          className={cn(
            fabClass,
            "bg-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.18)]",
          )}
        >
          <Image
            src="/assets/floatingWhatsApp.webp"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        sideOffset={12}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="w-[calc(100vw-1.5rem)] max-w-[340px] p-0 bg-gray-50 rounded-2xl overflow-hidden border-0 shadow-[0_10px_28px_rgba(0,0,0,0.2)]"
      >
        <div className="flex justify-between items-start gap-3 bg-primary px-4 py-3 text-primary-foreground">
          <div className="flex flex-col">
            <h4 className="font-cobaltRidge text-lg leading-tight">
              Talk to our team
            </h4>
            <p className="font-tthoves text-xs opacity-80">
              Mon to Fri, 9:00 AM to 6:00 PM
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close"
            className="rounded-full p-1 hover:bg-black/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-3 space-y-3">
          <SalesContactPanel
            source="floating"
            message={message}
            onActivate={() => setIsOpen(false)}
          />
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setShowContactForm(true);
            }}
            className="w-full text-center text-sm font-tthoves text-gray-600 underline underline-offset-4 hover:text-gray-900 py-1"
          >
            Prefer we call you back? Leave your details
          </button>
        </div>
      </PopoverContent>

      <ContactFormDialog
        open={showContactForm}
        onOpenChange={setShowContactForm}
      />
    </Popover>
  );
};

export default FloatingWhatsApp;
