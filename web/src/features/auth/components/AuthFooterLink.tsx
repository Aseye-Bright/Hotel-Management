import Link from "next/link";

export default function AuthFooterLink({ text, href, label }: { text: string; href: string; label: string }) {
  return (
    <p className="mt-6 text-center text-[14px] text-muted-foreground">
      {text}{" "}
      <Link href={href} className="fy-focus rounded font-semibold text-[var(--fy-text)] hover:underline">
        {label}
      </Link>
    </p>
  );
}
