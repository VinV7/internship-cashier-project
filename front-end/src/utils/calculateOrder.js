function calculateOrder(selectedMenu) {
    let total = 0;

    const selected_menu = selectedMenu
        .filter(menu => menu.quantity > 0)
        .map(menu => {

            // Calculate extras total
            const extrasTotal = Object.values(menu.selectedExtras)
                .flat()
                .reduce((sum, extra) => sum + extra.price, 0);

            // Subtotal for this menu
            const subtotal =
                (menu.price + extrasTotal) * menu.quantity;

            total += subtotal;
            total += 1/10 * subtotal;

            return {
                id: menu.id,
                quantity: menu.quantity,
                stock: menu.stock - menu.quantity,

                extras: Object.entries(menu.selectedExtras).flatMap(
                    ([extrasId, items]) =>
                        items.map(item => ({
                            extras_id: extrasId,
                            item_id: item.id,
                        }))
                ),
            };
        });

    return {
        total,
        selected_menu,
    };
}

export default calculateOrder