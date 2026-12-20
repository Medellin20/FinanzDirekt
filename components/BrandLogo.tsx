import Image from "next/image";

export default function BrandLogo({ name }: { name: string }) {
  return (
    <Image
      src="/ibercapital-logo.png"
      alt={name}
      width={208}
      height={52}
      unoptimized
      className="h-auto w-52 max-w-full rounded-lg"
    />
  );
}
