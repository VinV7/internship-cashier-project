const API_URL = import.meta.env.VITE_API_DELETE_MENU_URL;

/**
 * Send a request DELETE method request to the backend to delete menus
 * @param {Object} body - The request body containing menu item data to delete
 * @returns {Promise<Object>} The response data from the delete operation
 * @throws {Error} If the API request fails
 */
async function deleteMenu(body) {
    const response = await fetch(API_URL, {
        method  : 'DELETE',
        headers : {
            'Content-Type': 'application/json',
        },
        body    : JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error('Failed to delete menu.');
    }

    return await response.json();
}

export default deleteMenu;