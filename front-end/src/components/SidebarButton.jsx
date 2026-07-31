function SidebarButton({ svgLogo, btnName, active, onClick }) {
  return (
    <div
      className={
        active
          ? "btn-container group flex items-center gap-3 w-full h-12 my-2 rounded-lg bg-neutral-700 hover:cursor-default transition px-4"
          : "btn-container group flex items-center gap-3 w-full h-12 my-2 rounded-lg hover:bg-zinc-800 hover:cursor-default transition px-4"
      }
      onClick={onClick}
    >
      <div
        className={
          active
            ? "flex items-center gap-3 text-neutral-300 "
            : "flex items-center gap-3 text-neutral-500 group-hover:text-neutral-300 transition"
        }
      >
        {svgLogo}
        <span className="font-outfit text-xl">{btnName}</span>
      </div>
    </div>
  );
}

export default SidebarButton;
