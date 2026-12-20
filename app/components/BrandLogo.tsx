import Image from "next/image";

type LogoSize = "sm" | "md" | "lg";

const LOGO_PATHS: Record<string, string> = {
  CoreStory: "/logos/corestory.png",
  Datadog: "/logos/datadog.png",
  Appen: "/logos/appen.png",
  Thentia: "/logos/thentia.png",
  "Lakeside Software": "/logos/lakeside.png",
  "Google Cloud": "/logos/google-cloud.png",
  "Hugging Face": "/logos/huggingface.png",
  "Amazon Web Services": "/logos/aws.png",
  AWS: "/logos/aws.png",
  Microsoft: "/logos/microsoft.png",
};

const SIZE_CONFIG: Record<LogoSize, { box: string; px: number }> = {
  sm: { box: "w-5 h-5 p-0.5 rounded-sm", px: 16 },
  md: { box: "w-8 h-8 p-1.5 rounded-lg", px: 20 },
  lg: { box: "w-10 h-10 p-1.5 rounded-lg", px: 28 },
};

/** Renders a self-hosted official company or credential issuer mark in a framed container. */
export default function BrandLogo({
  name,
  size = "md",
  surface = "light",
  eager = false,
}: {
  name: string;
  size?: LogoSize;
  surface?: "light" | "dark";
  /** Load at once rather than when scrolled near, e.g. so the logo is there when the page is printed. */
  eager?: boolean;
}) {
  const src = LOGO_PATHS[name];
  if (!src) return null;

  const { box, px } = SIZE_CONFIG[size];
  const frameTone =
    surface === "dark"
      ? "bg-[#0E0E0E] border-[#FFD83A]/35"
      : "bg-white border-tan-200/90 dark:border-tan-400/30";

  return (
    <span
      className={`${frameTone} border inline-flex items-center justify-center shrink-0 shadow-2xs print:shadow-none ${box}`}
    >
      <Image
        src={src}
        alt=""
        width={px}
        height={px}
        loading={eager ? "eager" : undefined}
        className="w-full h-full object-contain"
      />
    </span>
  );
}
