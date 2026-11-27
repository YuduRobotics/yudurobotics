"use client";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CALL_LINES,
  ContactChannel,
  ContactLine,
  WHATSAPP_LINE,
  telUrl,
  trackContact,
  whatsappUrl,
} from "@/lib/contact";

export const WhatsAppGlyph = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={cn("h-4 w-4 shrink-0", className)}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

const channelIcon = (channel: ContactChannel, className?: string) =>
  channel === "whatsapp" ? (
    <WhatsAppGlyph className={className} />
  ) : (
    <Phone className={cn("h-4 w-4 shrink-0", className)} aria-hidden="true" />
  );

const actionVariants = {
  whatsapp:
    "bg-[#25D366] text-[#0B3D1F] hover:bg-[#1EBE5A] focus-visible:ring-[#25D366]",
  solid: "bg-primary text-primary-foreground hover:opacity-90",
  outline:
    "border border-current bg-transparent hover:bg-black/5 focus-visible:ring-current",
} as const;

export type ContactActionVariant = keyof typeof actionVariants;

interface ContactActionProps {
  channel: ContactChannel;
  line?: ContactLine;
  source: string;
  message?: string;
  variant?: ContactActionVariant;
  size?: "sm" | "md";
  label?: string;
  className?: string;
  onActivate?: () => void;
}

export const ContactAction = ({
  channel,
  line = CALL_LINES.primary,
  source,
  message,
  variant = channel === "whatsapp" ? "whatsapp" : "outline",
  size = "md",
  label,
  className,
  onActivate,
}: ContactActionProps) => {
  const isWhatsapp = channel === "whatsapp";
  const target = isWhatsapp ? WHATSAPP_LINE : line;
  const text = label ?? (isWhatsapp ? "WhatsApp" : "Call");

  return (
    <a
      href={isWhatsapp ? whatsappUrl(message) : telUrl(line)}
      target={isWhatsapp ? "_blank" : undefined}
      rel={isWhatsapp ? "noopener noreferrer" : undefined}
      aria-label={isWhatsapp ? "Chat with us on WhatsApp" : `Call ${line.display}`}
      onClick={() => {
        trackContact(channel, target, source);
        onActivate?.();
      }}
      className={cn(
        "inline-flex min-w-0 items-center justify-center gap-2 rounded-full font-tthoves-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        size === "sm" ? "h-9 px-4 text-sm" : "h-12 px-5 text-base",
        actionVariants[variant],
        className,
      )}
    >
      {channelIcon(channel, size === "md" ? "h-5 w-5" : undefined)}
      <span>{text}</span>
    </a>
  );
};

type Tone = "light" | "inherit";

interface CallLineRowProps {
  line: ContactLine;
  caption: string;
  source: string;
  tone?: Tone;
  onActivate?: () => void;
}

export const CallLineRow = ({
  line,
  caption,
  source,
  tone = "light",
  onActivate,
}: CallLineRowProps) => (
  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
    <div className="flex min-w-0 flex-col">
      <span
        className={cn(
          "text-xs font-tthoves",
          tone === "light" ? "text-gray-500" : "opacity-70",
        )}
      >
        {caption}
      </span>
      <a
        href={telUrl(line)}
        onClick={() => {
          trackContact("call", line, `${source}-number`);
          onActivate?.();
        }}
        className="w-fit font-tthoves-semiBold tracking-wide whitespace-nowrap hover:underline"
      >
        {line.display}
      </a>
    </div>
    <ContactAction
      channel="call"
      line={line}
      source={source}
      size="sm"
      variant="outline"
      onActivate={onActivate}
    />
  </div>
);

interface SalesContactPanelProps {
  source: string;
  message?: string;
  tone?: Tone;
  onActivate?: () => void;
  className?: string;
}

export const SalesContactPanel = ({
  source,
  message,
  tone = "light",
  onActivate,
  className,
}: SalesContactPanelProps) => (
  <div className={cn("flex w-full max-w-md flex-col gap-3", className)}>
    <ContactAction
      channel="whatsapp"
      source={`${source}-whatsapp`}
      message={message}
      label="Chat on WhatsApp"
      className="w-full"
      onActivate={onActivate}
    />
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl p-4",
        tone === "light"
          ? "bg-white shadow-sm ring-1 ring-black/5 text-gray-900"
          : "bg-black/10",
      )}
    >
      <CallLineRow
        line={CALL_LINES.primary}
        caption="Or call our sales team"
        source={`${source}-call-primary`}
        tone={tone}
        onActivate={onActivate}
      />
      <div
        className={cn(
          "h-px",
          tone === "light" ? "bg-gray-100" : "bg-current opacity-15",
        )}
      />
      <CallLineRow
        line={CALL_LINES.secondary}
        caption="Not reachable? Try this number"
        source={`${source}-call-secondary`}
        tone={tone}
        onActivate={onActivate}
      />
    </div>
  </div>
);
