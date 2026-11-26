import { API_BASE_URL } from "./config.js";

async function request(path, method = "GET", body) {
  const options = { method };
  if (body !== undefined) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(API_BASE_URL + path, options);
  } catch {
    throw new Error("Cannot reach the server. Check your internet connection and try again. The free server may need up to a minute to wake up.");
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The server sent an unexpected response. Please try again.");
  }

  if (!response.ok) {
    throw new Error(data.message || "The request failed.");
  }
  return data;
}

export const recordService = {
  list() { return request("/api/records"); },
  get(id) { return request(`/api/records/${id}`); },
  create(record) { return request("/api/records", "POST", record); },
  update(id, record) { return request(`/api/records/${id}`, "PUT", record); },
  remove(id) { return request(`/api/records/${id}`, "DELETE"); }
};
