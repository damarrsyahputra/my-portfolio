export default function Navbar() {
  const navItems = ["Home", "About", "Projects", "Contact"];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 bg-white rounded-full shadow-lg px-2 py-2">
        {navItems.map((item) => (
          <a
            key={item}
            href={"#" + item.toLowerCase()}
            className="px-4 py-2 rounded-full text-sm font-medium text-black hover:bg-yellow-400 transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}