export default function ProjectCard({ title, category, image, status, link }) {
  const isComingSoon = status === "coming-soon";
  const Wrapper = isComingSoon ? "div" : "a";

  return (
    <Wrapper
      {...(!isComingSoon && link
        ? { href: link, target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 block ${
        isComingSoon
          ? "opacity-60 cursor-not-allowed"
          : "cursor-pointer hover:border-yellow-400 transition-colors"
      }`}
    >
      {isComingSoon && (
        <span className="absolute top-3 right-3 z-10 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
          Coming Soon
        </span>
      )}

      <div className="w-full h-48 bg-neutral-800">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => (e.target.style.display = "none")}
        />
      </div>

      <div className="p-5">
        <h3 className="text-white font-bold text-lg">{title}</h3>
        <p className="text-white/50 text-sm mt-1">{category}</p>
      </div>
    </Wrapper>
  );
}