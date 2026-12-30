import Image from "next/image";

export default function Logo() {
  return (
    <a href="/" aria-label="KLYR Labs home" className="brand-mark">
      <Image
        src="/klyr-labs-wordmark.svg"
        alt="KLYR Labs"
        width={360}
        height={62}
        priority
      />
    </a>
  );
}
