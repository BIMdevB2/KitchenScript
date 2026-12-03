import { MOCK_USERS } from "../../mocks/users.js";

export async function loginUser(email, password) {
  const savedUsers = localStorage.getItem("users");
  const users = savedUsers ? JSON.parse(savedUsers) : MOCK_USERS;

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  return user;
}

export async function signupUser(newUserData) {
  const savedUsers = localStorage.getItem("users");
  const users = savedUsers ? JSON.parse(savedUsers) : MOCK_USERS;

  const emailExists = users.find((u) => u.email === newUserData.email);
  if (emailExists) {
    throw new Error("An account with this email already exists.");
  }

  const newUser = {
    id: Date.now(),
    fullName: newUserData.fullName,
    email: newUserData.email,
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
