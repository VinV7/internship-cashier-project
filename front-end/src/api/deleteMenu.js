const API_URL = import.meta.env.VITE_API_DELETE_MENU_URL;

async function deleteMenu(body) {
    const response = await fetch(API_URL, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error("Failed to delete menu.");
    }

    return await response.json();
}

export default deleteMenu