import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE,
    headers:{
        'Content-Type': 'application/json'
    }
});

export const shortenUrl = async(longUrl) => {
    const response = await api.post('/shorten', { longUrl });
    return response.data;
}

export const getAnalytics = async(shortCode) => {
    const response = await api.get(`/analytics/${shortCode}`);
    return response.data;
}

