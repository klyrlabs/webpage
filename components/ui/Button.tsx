import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonProps = {
    href?: string;
    children: React.ReactNode;
    variant?: "primary" | "secondary";
};

export default function Button({
    href,
    children,
    variant = "primary",
}: ButtonProps) {
    const className = `inline-flex
        items-center
        gap-2
        rounded-lg
        px-5
        py-[11px]
        text-[13.5px]
        font-medium
        transition-all
        duration-150
        active:scale-[0.98]
        ${
            variant === "secondary"
                ? "border border-zinc-700 bg-zinc-900/50 text-zinc-200 hover:bg-zinc-800"
                : "bg-[#6c47c6] text-white hover:brightness-110"
        }`;

    if (href) {
        return (
            <Link href={href} className={className}>
                {children}
                <ArrowRight size={15} strokeWidth={2.2} />
            </Link>
        );
    }

    return (
        <button className={className}>
            {children}
            <ArrowRight size={15} strokeWidth={2.2} />
        </button>
    );
}
