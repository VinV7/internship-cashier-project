function MenuTypeButton({ menuType, active, onClick }) {
  return (
    <div 
      className={
        active
          ? "flex place-items-center h-8 mx-2 px-4 bg-zinc-800 text-white rounded-xl hover:bg-zinc-700 hover:text-neutral-100 hover:cursor-pointer hover:transition"
          : "flex place-items-center h-8 mx-2 px-4 text-neutral-500 font-outfit text-sm font-light rounded-xl hover:bg-zinc-200 hover:text-neutral-900 hover:transition hover:cursor-pointer"
      }
      onClick={onClick}
    >
      {menuType}
    </div>
  );
}

export default MenuTypeButton;
