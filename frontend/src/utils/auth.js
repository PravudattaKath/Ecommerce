export const saveToken = (tokens) => {
  localStorage.setItem('access_token', tokens.access);
  localStorage.setItem('refresh_token', tokens.refresh);
};

export const clearTokens = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
};

export const getAccessTokens = () => {
    return localStorage.getItem('access_token');
};

export const getAccessToken = getAccessTokens;

export const authFetch = (url, options = {}) => {
    const token = getAccessTokens();
    const headers = options.headers ? { ...options.headers } : {};

    if (token)
        headers['Authorization'] = `Bearer ${token}`;

    return fetch(url, { ...options, headers });
};