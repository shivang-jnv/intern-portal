const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-frontend-url.vercel.app'] // We'll update this later
    : ['http://localhost:3000']
}));
app.use(express.json());

// Dummy data
const dummyUsers = [
  {
    id: 1,
    name: "John Doe",
    referralCode: "johndoe2025",
    totalDonations: 2500,
    rewards: ["Bronze Badge", "Early Bird"]
  },
  {
    id: 2,
    name: "Jane Smith", 
    referralCode: "janesmith2025",
    totalDonations: 4200,
    rewards: ["Silver Badge", "Top Contributor"]
  }
];

const leaderboard = [
  { name: "Jane Smith", donations: 4200 },
  { name: "John Doe", donations: 2500 },
  { name: "Mike Johnson", donations: 1800 },
  { name: "Sarah Wilson", donations: 1200 }
];

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

// Routes
app.get('/api/user/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = dummyUsers.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  
  res.json(user);
});

app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboard);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
