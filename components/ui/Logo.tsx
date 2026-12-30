"use client";

import Image from "next/image";

export default function Logo() {
    return (
        <a href="/" aria-label="KLYR Labs home" className="inline-flex shrink-0 items-center">
            <Image
                src="/klyr-labs-logo.svg"
                alt="KLYR Labs"
                width={809}
                height={167}
                priority
                className="h-10 w-auto"
            />
        </a>
    );
}
