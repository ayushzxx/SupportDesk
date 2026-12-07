// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// export async function apiRequest(endpoint, options = {}){
//     const response = await fetch(`${API_URL}${endpoint}`, {...options,
//         credentials: 'include',
//         headers: {
//             ...(options.body instanceof FormData ? {} : {'Content-Type': 'application/json'}),
//             ...options.headers
//         }
//     });

//     const data = await response.json().catch(()=>({}));

//     if(!response.ok){
//         const error = new Error(data.message || 'An error occurred');
//         error.status = response.status;
//         throw error;
//     }

//     return data;
// }

//This file will be responsible for sending requests to Express.



const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function apiRequest(endpoint, options = {}) {
    const token =
        typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        credentials: 'include',
        headers: {
            ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const error = new Error(data.message || 'An error occurred');
        error.status = response.status;
        throw error;
    }

    return data;
}