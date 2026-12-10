import { createApiError, ERROR_STATUS } from "./errorsApi.js";
const BASE_URL = "https://jsonplaceholder.typicode.com/users";

async function fetchUsers(url) {
    let response;

    try {
        response = await fetch(`${url}`);
    } catch {
        throw createApiError(ERROR_STATUS.SERVER_ERROR);
    }

    if (!response.ok) {
        throw createApiError(response.status);
    }

    return response.json();
}

export async function getProfileById(id) {
    const user = await fetchUsers(`${BASE_URL}/${id}`);

    return user;
}