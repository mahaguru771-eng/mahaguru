import { Book } from "@/lib/content";
export default function BookCover({ b, className = "" }: { b: Book; className?: string }) {
  return (
    <div
      className={`shine relative aspect-[3/4] overflow-hidden rounded-[3px] bg-pine shadow-[0_50px_80px_-40px_rgba(0,0,0,.7)] ${className}`}
    >
      {b.cover && (
        <img
          src={b.cover}
          alt={`${b.title} cover`}
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 flex flex-col justify-between border border-marigold/40 p-8 text-bone [margin:14px]">
        <span className="label text-marigold">{b.author}</span>
        <span className="h-display text-5xl">{b.title}</span>
      </div>
      <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/40 to-transparent" />
    </div>
  );
}
