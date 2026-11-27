"use client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import emailjs from "@emailjs/browser";
import PrivacyContent from "../../ui/footer/PrivacyContent";

export default function SubscribeSection() {
  const [activeDialog, setActiveDialog] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageCss, setMessageCss] = useState("");
  const handleDialogOpen = (dialogType: string) => {
    //e.preventDefault();
    setActiveDialog(dialogType);
  };

  const handleDialogClose = () => {
    setActiveDialog(null);
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubscribe = async () => {
    if (!email) {
      setMessageCss("mt-4 text-sm text-red-300 font-medium text-center");
      setMessage("Email address cannot be empty. Please enter your email.");
      return;
    }

    if (!isValidEmail(email)) {
      setMessageCss("mt-4 text-sm text-red-300 font-medium text-center");
      setMessage("Invalid email format. Please enter a valid email address.");
      return;
    }

    setMessageCss("mt-4 text-sm text-green-300 font-medium text-center");
    setMessage("Please wait while we add you to our subscription list.");

    try {
      const params = {
        to_email: email,
      };

      const result = await emailjs.send(
        "service_914xqcq",
        "template_99dwsab",
        params,
        { publicKey: "Kk2NEj5Tha3DvZ3HK" }
      );

      if (result.status === 200) {
        setMessageCss("mt-4 text-sm text-green-300 font-medium text-center");
        setMessage("Subscription successful! Check your inbox for updates.");
        setEmail(""); // Clear the input field
      }
    } catch (error) {
      setMessageCss("mt-4 text-sm text-red-300 font-medium text-center");
      setMessage("Failed to subscribe. Please try again later.");
      console.error("Error sending email:", error);
    }
  };

  return (
    <div className="bg-primary rounded-section text-primary-foreground px-5 xs:px-8 py-10 md:py-16 flex flex-col items-center justify-center text-center">
      <h1 className="text-3xl md:text-5xl mb-4 font-cobaltRidge tracking-wide">
        Partner with Yudu
      </h1>
      <p className="text-base md:text-lg font-tthoves md:w-[60%] opacity-70">
        Join us in revolutionizing robotics. Get exclusive updates,
        collaboration opportunities, and insights straight to your inbox.
        Stay connected. Stay innovative.
      </p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          handleSubscribe();
        }}
        className="mt-8 w-full max-w-md"
      >
        <div className="flex items-center gap-1.5 rounded-full bg-white p-1.5 shadow-lg transition-shadow focus-within:ring-4 focus-within:ring-white/30">
          <label htmlFor="subscribe-email" className="sr-only">
            Email address
          </label>
          <input
            id="subscribe-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            className="h-11 min-w-0 flex-1 bg-transparent pl-4 font-tthoves text-base text-gray-900 placeholder:text-gray-400 focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            type="submit"
            className="h-11 shrink-0 rounded-full bg-primary px-5 sm:px-6 font-tthoves-semiBold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Subscribe
          </button>
        </div>
        <p className="mt-3 text-sm font-tthoves opacity-70">
          We care about your data. Read our{" "}
          <button
            type="button"
            onClick={() => handleDialogOpen("privacy")}
            className="underline underline-offset-2"
          >
            privacy policy
          </button>
          .
        </p>
        {message && (
          <p role="status" aria-live="polite" className={messageCss}>
            {message}
          </p>
        )}
      </form>
      <Dialog open={!!activeDialog} onOpenChange={handleDialogClose}>
        <DialogContent
          className="w-[100%] h-[80vh] overflow-y-auto text-black mx-auto"
          style={{
            overflowY: "auto",
            WebkitOverflowScrolling: "touch", // Smooth scrolling on iOS
            scrollbarWidth: "none", // Firefox
            msOverflowStyle: "none", // Internet Explorer/Edge
          }}
        >
          <DialogHeader>
            <DialogTitle>
              {activeDialog === "privacy"
                ? "Privacy Policy"
                : "Terms & Conditions"}
            </DialogTitle>
            <DialogDescription className="text-black">
              Last Updated: 31st October 2024
            </DialogDescription>
          </DialogHeader>

          <div className="text-black ">
            {activeDialog === "privacy" && <PrivacyContent />}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
