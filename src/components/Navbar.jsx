export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <img
          src="https://capp.nicepage.com/de673c0d396fbe20ae43a9e275289982d7cd6c87/images/default-logo.png"
          alt="Fitness Studio Logo"
          className="h-10 w-auto"
        />

        {/* NAV */}
        <nav className="flex gap-8 text-sm uppercase tracking-wide">
          <button onClick={() => scrollTo("hero")}>Home</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("team")}>Team</button>
          <button onClick={() => scrollTo("promise")}>Promise</button>
          <button onClick={() => scrollTo("help")}>Contact</button>
        </nav>
      </div>
    </header>
  );
}
