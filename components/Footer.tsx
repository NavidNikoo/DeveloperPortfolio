import { profile } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="flex flex-col gap-2 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          Designed and built by {profile.name}. Crafted with Next.js, Tailwind,
          and Framer Motion.
        </p>
        <p className="font-mono">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
