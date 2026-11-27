import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContactCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  children?: ReactNode;
  className?: string;
}

const ContactCard = ({
  icon,
  title,
  description,
  children,
  className,
}: ContactCardProps) => (
  <div
    className={cn(
      "flex h-full flex-col gap-4 rounded-2xl bg-black/10 p-5 sm:p-6 text-left",
      className,
    )}
  >
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-black/10">
        {icon}
      </span>
      <h3 className="font-tthoves-medium text-lg leading-tight">{title}</h3>
    </div>
    <p className="font-tthoves text-sm opacity-70">{description}</p>
    {children && <div className="flex flex-col gap-3">{children}</div>}
  </div>
);

export const ContactDivider = () => (
  <div className="h-px bg-current opacity-15" />
);

export const ContactEmail = ({ email }: { email: string }) => (
  <a
    href={`mailto:${email}`}
    className="w-fit break-all font-tthoves-medium hover:underline"
  >
    {email}
  </a>
);

export default ContactCard;
