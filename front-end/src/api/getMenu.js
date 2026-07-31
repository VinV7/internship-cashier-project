const API_URL = import.meta.env.VITE_API_GET_MENU_URL;

async function getMenus() {
    const response = await fetch(API_URL, {method: "GET"});

    if (!response.ok) {
        throw new Error("Failed to fetch menus");
    }

    return response.json();
}

export default getMenus