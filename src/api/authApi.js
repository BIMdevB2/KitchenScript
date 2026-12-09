import { MOCK_USERS } from "../mocks/users.js";
import { createApiError, ERROR_STATUS } from "./errorsApi.js";

export async function loginUser(email, password) {
  const savedUsers = localStorage.getItem("users");
  const users = savedUsers ? JSON.parse(savedUsers) : MOCK_USERS;
  const cleanEmail = email.trim().toLowerCase();

  const user = users.find(
    (u) => u.email.toLowerCase() === cleanEmail && u.password === password,
  );

  if (!user) {
    throw createApiError(ERROR_STATUS.UNAUTHORIZED, "Invalid email or password.");
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  return user;
}

export async function signupUser(newUserData) {
  const savedUsers = localStorage.getItem("users");
  const users = savedUsers ? JSON.parse(savedUsers) : MOCK_USERS;
  const cleanEmail = newUserData.email.trim().toLowerCase();

  const emailExists = users.find((u) => u.email.toLowerCase() === cleanEmail);
  if (emailExists) {
    throw createApiError(ERROR_STATUS.BAD_REQUEST, "An account with this email already exists.");
  }

  const newUser = {
    id: Date.now(),
    fullName: newUserData.fullName.trim(),
    email: cleanEmail,
    favoriteCuisine: newUserData.favoriteCuisine,
    password: newUserData.password,
  };

  const updatedUsers = [...users, newUser];
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  localStorage.setItem("currentUser", JSON.stringify(newUser));

  return newUser;
}

export function getCurrentUser() {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
}

export function logoutUser() {
  localStorage.removeItem("currentUser");
}
