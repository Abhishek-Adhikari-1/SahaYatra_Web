import Image from "next/image";

export function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
      <Image
        src="/images/sahayatra-logo.svg"
        alt=""
        width={48}
        height={48}
        className="size-12 rounded-lg object-contain dark:bg-white dark:p-1"
      />
      SahaYatra
    </div>
  );
}
