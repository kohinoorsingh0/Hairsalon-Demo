import { ScissorsIcon } from "@/components/Icons";

interface IvoryPhotoBlockProps {
  label: string;
  sublabel?: string;
  className?: string;
}

export function IvoryPhotoBlock({
  label,
  sublabel,
  className = "",
}: IvoryPhotoBlockProps) {
  return (
    <div
      className={`card-interactive relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-surface via-ivory to-ivory-soft p-8 text-center ${className}`.trim()}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[12px] border border-gold/25"
      />
      <span className="animate-float relative inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep shadow-xs">
        <ScissorsIcon className="h-8 w-8" />
      </span>
      <p className="relative mt-4 font-serif text-2xl font-semibold text-ink">
        {label}
      </p>
      {sublabel ? (
        <p className="relative mt-1 text-base text-muted">{sublabel}</p>
      ) : null}
    </div>
  );
}
