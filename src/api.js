const BASE_URL = "http://localhost:8080/api";

export async function login(username, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password })
  });

  if (!response.ok) {
    throw new Error("Invalid credentials");
  }

  return response.json();
}

export async function getProducts() {
  const response = await fetch(`${BASE_URL}/products`);
  return response.json();
}

export async function addProduct(product) {
  const response = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });
  return response.json();
}

export async function deleteProduct(id) {
  await fetch(`${BASE_URL}/products/${id}`, {
    method: "DELETE"
  });
}

export async function getReports() {
  const response = await fetch(`${BASE_URL}/reports`);
  return response.json();
}
