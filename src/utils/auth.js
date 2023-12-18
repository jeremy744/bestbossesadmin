export const logout = (history) => {
  window.localStorage.removeItem("info");
  history("/");
};
