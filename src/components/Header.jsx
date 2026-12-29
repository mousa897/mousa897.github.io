const pages = ["Projects", "Experience", "Skills", "Contact"];

function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2.5 py-6">
      <p className="font-semibold text-lilac">Software engineer, Amman</p>
      <nav aria-label="Main" className="flex flex-wrap gap-x-4 gap-y-2 font-medium md:gap-x-7">
        {pages.map((page) => (
          <a key={page} href={`#${page.toLowerCase()}`} className="py-1 hover:text-lilac">
            {page}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
