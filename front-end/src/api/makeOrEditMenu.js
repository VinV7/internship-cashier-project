const API_URL = import.meta.env.VITE_API_MAKE_EDIT_MENU_URL;

async function makeOrEditMenu(body) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error("Failed to save menu.");
    }

    return await response.json();
}

export default makeOrEditMenu;