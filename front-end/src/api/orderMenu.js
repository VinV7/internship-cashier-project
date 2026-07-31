const API_URL = import.meta.env.VITE_API_ORDER_MENU_URL;

async function orderMenu(body) {
    const response = await fetch(
        API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        }
    )

    if (!response.ok) {
        throw new Error("Failed to save order.");
    }

    return await response.json();
}

export default orderMenu