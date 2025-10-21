// export interface ApiResponse<T = any> {
//   message?: string;
//   doctor?: T;
//   doctors?: T[];
//   appointment?: T;
//   appointments?: T[];
// }

// export async function getJSON(url: string) {
//   const res = await fetch(`http://localhost:4000${url}`, {
//     method: "GET",
//     credentials: "include",
//   });
//   if (!res.ok) throw new Error("Failed to fetch");
//   return res.json();
// }

// export async function postJSON(url: string, body: any) {
//   const res = await fetch(`http://localhost:4000${url}`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     credentials: "include",
//     body: JSON.stringify(body),
//   });
//   if (!res.ok) {
//     const data = await res.json();
//     throw new Error(data.message || "Request failed");
//   }
//   return res.json();
// }

// export async function patchJSON(url: string, body: any) {
//   const res = await fetch(`http://localhost:4000${url}`, {
//     method: "PATCH",
//     headers: { "Content-Type": "application/json" },
//     credentials: "include",
//     body: JSON.stringify(body),
//   });
//   if (!res.ok) {
//     const data = await res.json();
//     throw new Error(data.message || "Request failed");
//   }
//   return res.json();
// }

// // lib/api.ts

// export async function deleteJSON(url: string) {
//   const res = await fetch(`http://localhost:4000${url}`, {
//     method: "DELETE",
//     headers: { "Content-Type": "application/json" },
//     credentials: "include",
//   });

//   if (!res.ok) {
//     const data = await res.json();
//     throw new Error(data.message || "Request failed");
//   }

//   return res.json();
// }


// lib/api.ts

export interface ApiResponse<T = any> {
  message?: string;
  doctor?: T;
  doctors?: T[];
  appointment?: T;
  appointments?: T[];
}

export async function getJSON<T = any>(url: string): Promise<T> {
  const res = await fetch(`http://localhost:4000${url}`, {
    method: "GET",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export async function postJSON<T = any>(url: string, body: any): Promise<T> {
  const res = await fetch(`http://localhost:4000${url}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || "Request failed");
  }
  return res.json();
}

export async function patchJSON<T = any>(url: string, body: any): Promise<T> {
  const res = await fetch(`http://localhost:4000${url}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || "Request failed");
  }
  return res.json();
}

export async function deleteJSON<T = any>(url: string): Promise<T> {
  const res = await fetch(`http://localhost:4000${url}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || "Request failed");
  }
  return res.json();
}
