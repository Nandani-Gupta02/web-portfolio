const links = [
  { label: "Work", href: "#work" },
  { label: "Tracks", href: "#tracks" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 sm:px-6 md:px-10 md:py-5">
      <a href="#top" className="hidden font-display text-2xl sm:block">
        Nandani Gupta
      </a>
      <nav className="ml-auto rounded-full border border-ink/10 bg-bg/80 p-1 shadow-sm backdrop-blur">
        <ul className="flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="block rounded-full px-3 py-2 text-xs transition-colors hover:bg-ink hover:text-bg sm:px-4 sm:text-sm"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}