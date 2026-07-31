function ExtrasCheckbox({ menu, setSelectedMenu }) {

    const toggleExtra = (extras, item) => {

        setSelectedMenu(prev =>
            prev.map(currentMenu => {

                if (currentMenu.id !== menu.id)
                    return currentMenu;

                const current =
                    currentMenu.selectedExtras[extras.id] ?? [];

                let updated;

                if (extras.extrasType === "Single Choice") {

                    const alreadySelected =
                        current.some(e => e.id === item.id);

                    updated = alreadySelected ? [] : [item];

                } else {

                    const alreadySelected =
                        current.some(e => e.id === item.id);

                    updated = alreadySelected
                        ? current.filter(e => e.id !== item.id)
                        : [...current, item];
                }

                return {
                    ...currentMenu,

                    selectedExtras: {
                        ...currentMenu.selectedExtras,

                        [extras.id]: updated,
                    },
                };
            })
        );
    };

    const formatRupiah = price =>
        price === 0
            ? "Gratis"
            : `+Rp ${price.toLocaleString("id-ID")}`;

    return (
        <>
            {menu.extras.map(extras => (

                <div
                    key={extras.id}
                    className="rounded-xl border border-neutral-200 bg-white p-4 mb-4"
                >

                    <div className="flex justify-between">

                        <span className="font-semibold">
                            {extras.title}
                        </span>

                        <span className="text-sm">
                            {extras.extrasType}
                        </span>

                    </div>

                    <div className="mt-4 flex flex-col gap-3">

                        {extras.items.map(item => (

                            <label
                                key={item.id}
                                className="flex justify-between items-center rounded-lg border border-neutral-200 px-3 py-2 cursor-pointer hover:bg-neutral-50"
                            >

                                <div className="flex items-center gap-3">

                                    <input
                                        type="checkbox"

                                        checked={
                                            (
                                                menu.selectedExtras[extras.id] ?? []
                                            ).some(
                                                extra => extra.id === item.id
                                            )
                                        }

                                        onChange={() =>
                                            toggleExtra(extras, item)
                                        }

                                        className="accent-amber-500"

                                        readOnly
                                    />

                                    <span>
                                        {item.label}
                                    </span>

                                </div>

                                <span>
                                    {formatRupiah(item.price)}
                                </span>

                            </label>

                        ))}

                    </div>

                </div>

            ))}
        </>
    );
}

export default ExtrasCheckbox;