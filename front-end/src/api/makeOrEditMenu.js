const API_URL = import.meta.env.VITE_API_MAKE_EDIT_MENU_URL;

/**
 * Creates or edits a menu item via the API
 * @param {Object} body - The request body containing menu item data to save
 * @returns {Promise<Object>} The response data from the save operation
 * @throws {Error} If the API request fails
 */
async function makeOrEditMenu(body) {
    const response = await fetch(API_URL, {
        method  : 'POST',
        headers : {
            'Content-Type': 'application/json',
        },
        body    : JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error('Failed to save menu.');
    }

    return await response.json();
}

export default makeOrEditMenu;