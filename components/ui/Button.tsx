import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonProps = {
    href?: string;
    children: React.ReactNode;
};

export default function Button({ href, children }: ButtonProps) {
    const className = `
inline-flex
items-center
gap-2
rounded-lg
bg-[#6c47c6]
px-5
py-[11px]
text-[13.5px]
font-medium
text-white
transition-all
duration-150
hover:brightness-110
active:scale-[0.98]
`;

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
