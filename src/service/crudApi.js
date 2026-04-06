const API_BASE = "http://localhost:8080";

export const crudApi = {
    // --- headers default ---
    getHeaders: () => ({
        "Content-Type": "application/json",
    }),
    // --- headers default (auto attach token JWT) ---
    getHeadersApi: () => {
        const token = localStorage.getItem("token");
        console.log("TOKEN:", token);
        return {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        };
    },
    // --- ambil semua model metadata ---
    getModels: async () => {
        console.log("[crudApi] Fetching models...");
        const res = await fetch(`${API_BASE}/auth/model`, { // endpoint backend lo /auth/model
        method: "GET",
        headers: crudApi.getHeaders(),
        });

        console.log("[crudApi] Response status:", res.status);
        if (!res.ok) {
        const text = await res.text();
        console.error("[crudApi] Failed fetch models:", text);
        throw new Error("Failed to fetch models");
        }

        const data = await res.json();
        console.log("[crudApi] Models data:", data);
        return data;
    },

    // --- helper buat endpoint CRUD ---
    endpoint: (model) => `/api/${model.toLowerCase()}`,

    getAll: async (model) => {
        const res = await fetch(`${API_BASE}${crudApi.endpoint(model)}`, {
            method: "GET",
            headers: crudApi.getHeadersApi(),
            credentials: "include",
        });

        if (!res.ok) {
            const text = await res.text();
            console.error(`[crudApi] Failed fetch ${model}:`, text);
            throw new Error(`Failed to fetch ${model}`);
        }

        const json = await res.json();
        // console.error(`ANJING ${model}:`, json);
        // kembalikan data array saja
        return json.data ?? [];
    },


    create: async (model, data) => {
        const res = await fetch(`${API_BASE}${crudApi.endpoint(model)}`, {
        method: "POST",
        headers: crudApi.getHeadersApi(),
        body: JSON.stringify(data),
        });

        if (!res.ok) {
        const text = await res.text();
        console.error(`[crudApi] Failed create ${model}:`, text);
        throw new Error(`Failed to create ${model}`);
        }

        return await res.json();
    },

    update: async (model, id, data) => {
        const res = await fetch(`${API_BASE}${crudApi.endpoint(model)}/${id}`, {
        method: "PUT",
        headers: crudApi.getHeadersApi(),
        body: JSON.stringify(data),
        });

        if (!res.ok) {
        const text = await res.text();
        console.error(`[crudApi] Failed update ${model}:`, text);
        throw new Error(`Failed to update ${model}`);
        }

        return await res.json();
    },

    remove: async (model, id) => {
        const res = await fetch(`${API_BASE}${crudApi.endpoint(model)}/${id}`, {
        method: "DELETE",
        headers: crudApi.getHeadersApi(),
        });

        if (!res.ok) {
        const text = await res.text();
        console.error(`[crudApi] Failed delete ${model}:`, text);
        throw new Error(`Failed to delete ${model}`);
        }

        return await res.json();
    },
};