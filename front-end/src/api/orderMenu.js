const API_URL = import.meta.env.VITE_API_ORDER_MENU_URL;

/**
 * Send a POST method request to the backend for ordering menus
 * @param {Object} body - The request body containing order data to submit
 * @returns {Promise<Object>} The response data from the order operation
 * @throws {Error} If the API request fails
 */
async function orderMenu(body) {
    const response = await fetch(API_URL, {
        method  : 'POST',
        headers : {
            'Content-Type': 'application/json',
        },
        body    : JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error('Failed to save order.');
    }

    return await response.json();
}

export default orderMenu;