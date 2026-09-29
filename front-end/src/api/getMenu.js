const API_URL = import.meta.env.VITE_API_GET_MENU_URL;

/**
 * Fetches menu items from the API
 * @returns {Promise<Object>} The response data from the fetch operation
 * @throws {Error} If the API request fails
 */
async function getMenus() {
    const response = await fetch(API_URL, {
        method: 'GET',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch menus');
    }

    return await response.json();
}

export default getMenus;