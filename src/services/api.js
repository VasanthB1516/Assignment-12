// export function useFetch(endpoint, baseUrl = "http://localhost:8000") {
//   return async (method = "GET", payload = null) => {
//     const options = {
//       method,
//       headers: {
//         "Content-Type": "application/json",
//       },
//     };

//     if (payload && method !== "GET") {
//       options.body = JSON.stringify(payload);
//     }

//     try {
//       const res = await fetch(`${baseUrl}/${endpoint}`, options);

//       const data = await res.json().catch(() => ({}));

//       if (!res.ok) {
//         throw new Error(data.message || `Error: ${res.status}`);
//       }

//       return data;
//     } catch (err) {
//       console.error("Fetch error:", err);
//       throw err;
//     }
//   };
// }
