import { sendGAEvent, sendGTMEvent } from "@next/third-parties/google";

export type ContactChannel = "whatsapp" | "call";
export type ContactLineId = "whatsapp" | "primary" | "secondary";

export interface ContactLine {
  id: ContactLineId;
  number: string;
  display: string;
}

export const WHATSAPP_LINE: ContactLine = {
  id: "whatsapp",
  number: "919844179961",
  display: "+91 984 417 9961",
};

export const CALL_LINES: Record<"primary" | "secondary", ContactLine> = {
  primary: {
    id: "primary",
    number: "919606047527",
    display: "+91 960 604 7527",
  },
  secondary: {
    id: "secondary",
    number: "917975705131",
    display: "+91 797 570 5131",
  },
};

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Yudu Robotics, I would like to know more about your products.";

export const whatsappUrl = (message: string = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_LINE.number}?text=${encodeURIComponent(message)}`;

export const telUrl = (line: ContactLine = CALL_LINES.primary) =>
  `tel:+${line.number}`;

export const trackContact = (
  channel: ContactChannel,
  line: ContactLine,
  source: string,
) => {
  const value = channel === "whatsapp" ? "whatsapp clicks" : "call clicks";
  const payload = { event: "buttonClicked", value, line: line.id, source };
  sendGTMEvent(payload);
  sendGAEvent(payload);
};

export const productWhatsappUrl = (productName: string) =>
  whatsappUrl(`Hi, I want to buy ${productName}`);
