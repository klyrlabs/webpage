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
    const variantClass =
        variant === "secondary" ? "button-secondary" : "button-primary";

    const className = `inline-flex
        items-center
        gap-2
        rounded-full
        px-5
        py-[11px]
        text-[13.5px]
        font-medium
        transition-all
        duration-150
        active:scale-[0.98]
        ${variantClass}`;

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
