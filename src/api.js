const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8000/api/v1';

function authHeader() {
  const token = localStorage.getItem('eyedeo_token');
  return token ? { 'Authorization': 'Bearer ' + token } : {};
}

export async function post(url, data) {
  const res = await fetch(API_BASE + url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function get(url) {
  const res = await fetch(API_BASE + url, {
    method: 'GET',
    headers: { ...authHeader() }
  });
  return res.json();
}

export async function put(url, data) {
  const res = await fetch(API_BASE + url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function remove(url) {
  const res = await fetch(API_BASE + url, {
    method: 'DELETE',
    headers: { ...authHeader() }
  });
  return res.json();
}

// used for file upload
export async function uploadFile(url, file) {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(API_BASE + url, {
    method: 'POST',
    headers: { ...authHeader() },
    body: form
  });
  return res.json();
}

export function saveToken(token) {
  localStorage.setItem('eyedeo_token', token);
}

export function clearToken() {
  localStorage.removeItem('eyedeo_token');
}

export function getToken() {
  return localStorage.getItem('eyedeo_token');
}
export default { API_BASE };
