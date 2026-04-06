const API_BASE = "http://localhost:8080";

export async function registerUser(data) {
  console.log("CALL REGISTER API", data);

  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  console.log("RESPONSE STATUS", res.status);

  const json = await res.json();

  if (!res.ok || json.success === false) {
    throw new Error(json.message || "Register failed");
  }

  return json;
}

/* ===================== */
/* LOGIN */
/* ===================== */
export async function loginUser(data) {
  console.log("CALL LOGIN API", data);

  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  // console.log("LOGIN STATUS", res);

  const json = await res.json();

  if (!res.ok || json.success === false) {
    throw new Error(json.message || "Login failed");
  }

  return json; // { success, message, data }
}