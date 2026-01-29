// client/src/services/auth.js
import { apiRequest } from "./api";

export function signupUser({ fName, lName, email, password }) {
  return apiRequest("/signup", {
    method: "POST",
    body: JSON.stringify({ fName, lName, email, password }),
  });
}

export function signinUser({ email, password }) {
  return apiRequest("/signin", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function addBlog({ blogTitle, blogDescripation, autherName, userEmail }) {
  return apiRequest("/add-blog", {
    method: "POST",
    body: JSON.stringify({ blogTitle, blogDescripation, autherName, userEmail }),
  });
}

export function getUserBlogs(email) {
  return apiRequest(`/user-blogs/${encodeURIComponent(email)}`, {
    method: "GET",
  });
}
