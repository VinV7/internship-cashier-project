const foodIcons = {
  "Main Dish": "🍛",
  Snacks: "🍟",
  Desserts: "🍰",
  Drinks: "🥤",
};

function MenuCard({ menu, onClick }) {
  const formatRupiah = (price) =>
    `Rp ${Number(price).toLocaleString("id-ID")}`;

  const unavailable = Number(menu.stock) === 0;

  return (
    <div
      onClick={!unavailable ? onClick : undefined}
      className={`
        bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 transition-shadow
        ${
          unavailable
            ? "opacity-50 cursor-not-allowed"
            : "cursor-pointer hover:shadow-md"
        }
      `}
    >
      <div className="text-2xl mb-3">
        {foodIcons[menu.foodtype] ?? "🍽️"}
      </div>

      <h3 className="font-semibold text-lg text-slate-800">
        {menu.name}
      </h3>

      <p className="font-semibold text-sky-900">
        {formatRupiah(menu.price)}
      </p>

      {unavailable && (
        <span className="inline-block mt-3 px-2 py-1 text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-full">
          Unavailable
        </span>
      )}
    </div>
  );
}

export default MenuCard;