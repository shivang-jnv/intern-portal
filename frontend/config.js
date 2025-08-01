const config = {
  API_BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://your-backend-url.onrender.com/api' // We'll update this later
    : 'http://localhost:5000/api'
};

export default config;
