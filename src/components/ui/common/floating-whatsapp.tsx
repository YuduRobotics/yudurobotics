"use client";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import renderSvg from "@/svgImport";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import ContactFormDialog from "./contact-form-dialog";
import { SalesContactPanel } from "./contact-actions";
import { X } from "lucide-react";
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/contact";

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

  const message = useMemo(() => {
    const page = pathname?.split("/").filter(Boolean).pop();
    if (!page) return DEFAULT_WHATSAPP_MESSAGE;
    const pageName = page.replace(/[_-]+/g, " ");
    return `Hi Yudu Robotics, I am interested in ${pageName}. Please share more details.`;
  }, [pathname]);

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
          className="fixed bottom-20 sm:right-4 right-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
          style={{ zIndex: 50 }}
        >
          <div>{renderSvg("floatingWhatsApp")}</div>
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        sideOffset={12}
        className="w-[calc(100vw-1rem)] max-w-[340px] p-0 bg-gray-50 mr-2 md:mr-4 rounded-2xl overflow-hidden border-0 shadow-xl"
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
