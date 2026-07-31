function MenuExtrasSection({ title, extrasType, items }) {
    return (
        <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
                <h3 className="text-sm font-semibold">{title}</h3>
                <span className="px-2 py-0.5 text-[10px] font-medium text-neutral-500 bg-neutral-100 rounded-full">{extrasType}</span>
            </div>
            <ul className="flex flex-col gap-1">
                {items.map((item, i) => (
                    <li key={i} className="flex justify-between text-sm text-neutral-500">
                        <span>{item.label}</span>
                        <span className="font-semibold text-neutral-900 ml-6">{item.price}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default MenuExtrasSection