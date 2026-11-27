import { sendGAEvent, sendGTMEvent } from "@next/third-parties/google";

export type ContactChannel = "whatsapp" | "call";
export type ContactLineId = "primary" | "secondary";

export interface ContactLine {
  id: ContactLineId;
  label: string;
  number: string;
  display: string;
}

export const SALES_LINES: Record<ContactLineId, ContactLine> = {
  primary: {
    id: "primary",
    label: "Sales",
    number: "919844179961",
    display: "+91 984 417 9961",
  },
  secondary: {
    id: "secondary",
    label: "Alternate sales",
    number: "917975705131",
    display: "+91 797 570 5131",
  },
};

export const SALES_LINE_LIST: ContactLine[] = [
  SALES_LINES.primary,
  SALES_LINES.secondary,
];

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Yudu Robotics, I would like to know more about your products.";

export const whatsappUrl = (
  line: ContactLine = SALES_LINES.primary,
  message: string = DEFAULT_WHATSAPP_MESSAGE,
) => `https://wa.me/${line.number}?text=${encodeURIComponent(message)}`;

export const telUrl = (line: ContactLine = SALES_LINES.primary) =>
  `tel:+${line.number}`;

export const contactUrl = (channel: ContactChannel, line: ContactLine, message?: string) =>
  channel === "whatsapp" ? whatsappUrl(line, message) : telUrl(line);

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
  whatsappUrl(SALES_LINES.primary, `Hi, I want to buy ${productName}`);
