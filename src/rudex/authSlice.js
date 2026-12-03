import { createSlice } from "@reduxjs/toolkit";

const ACCOUNTS_KEY = "userdesk.accounts";
const SESSION_KEY = "userdesk.session";

const readAccounts = () => {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
  } catch {
    return [];
  }
};

const readSession = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: { user: readSession() },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;

export const registerUser = (values) => (dispatch) => {
  const accounts = readAccounts();
  const email = values.email.trim().toLowerCase();
  if (accounts.some((account) => account.email === email)) {
    return { error: "An account with this email already exists. Sign in instead." };
  }

  const account = {
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email,
    password: values.password,
    photoUrl: values.photoUrl || "",
  };
  const user = { firstName: account.firstName, lastName: account.lastName, email, photoUrl: account.photoUrl };
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, account]));
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  dispatch(setUser(user));
  return { user };
};

export const loginUser = (values) => (dispatch) => {
  const email = values.email.trim().toLowerCase();
  const account = readAccounts().find((entry) => entry.email === email && entry.password === values.password);
  if (!account) return { error: "Email or password is incorrect." };

  const user = { firstName: account.firstName, lastName: account.lastName, email, photoUrl: account.photoUrl || "" };
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  dispatch(setUser(user));
  return { user };
};

export const logoutUser = () => (dispatch) => {
  localStorage.removeItem(SESSION_KEY);
  dispatch(clearUser());
};

export const startSession = (responseUser, fallback = {}) => (dispatch) => {
  const user = {
    firstName: responseUser?.firstName || responseUser?.firstname || fallback.firstName || "",
    lastName: responseUser?.lastName || responseUser?.lastname || fallback.lastName || "",
    email: responseUser?.email || fallback.email || "",
    photoUrl: responseUser?.photoUrl || responseUser?.photo || responseUser?.image || fallback.photoUrl || "",
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  dispatch(setUser(user));
  return { user };
};

export default authSlice.reducer;
