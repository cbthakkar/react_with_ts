// // utils/auth.js
// export const isAuthenticated = () => {
//     return localStorage.getItem("token") !== null;
//   };
export const isAuthenticated = (): boolean => {
  return localStorage.getItem("token") !== null;
};
