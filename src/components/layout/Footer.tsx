export default function Footer() {
  return (
    <footer className="border-t border-base-hairline mt-20">
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-ink-faint text-xs">
          Trackline — a multi-sport analytics dashboard. Built with React, TypeScript &amp; public REST APIs.
        </p>
        <p className="text-ink-faint text-xs font-mono">
          Data: TheSportsDB · Jolpica-F1
        </p>
      </div>
    </footer>
  );
}
