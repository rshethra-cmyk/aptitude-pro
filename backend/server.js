import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from './models/User.js';
import Question from './models/Question.js';
import Result from './models/Result.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'aptitudepro_secret_key';

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/aptitudepro')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Auth Middleware
const auth = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// --- AUTH APIs ---
app.post('/api/signup', async (req, res) => {
  try {
    const { username, email, password } = req.req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    user = new User({ username, email, password: hashedPassword });
    await user.save();
    
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user._id, username, email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user._id, username: user.username, email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- CONTENT APIs ---
// Seed some data if empty
app.get('/api/seed', async (req, res) => {
  const count = await Question.countDocuments();
  if (count === 0) {
    const mockQuestions = [
      { topic: 'Quantitative Aptitude', subtopic: 'Time & Work', questionText: 'A can do a piece of work in 10 days and B in 15 days. Working together, in how many days will they finish the work?', options: ['5 days', '6 days', '8 days', '12 days'], correctAnswer: '6 days' },
      { topic: 'Quantitative Aptitude', subtopic: 'Time & Work', questionText: 'If 5 men can harvest a field in 12 days, how many men are needed to harvest it in 3 days?', options: ['15', '20', '25', '30'], correctAnswer: '20' },
      { topic: 'Programming Languages', subtopic: 'React', questionText: 'Which hook is used to manage side effects in functional components?', options: ['useState', 'useReducer', 'useEffect', 'useMemo'], correctAnswer: 'useEffect' },
    ];
    await Question.insertMany(mockQuestions);
    res.json({ message: 'Database seeded' });
  } else {
    res.json({ message: 'Already seeded' });
  }
});

app.get('/api/topics', async (req, res) => {
  const topics = await Question.distinct('topic');
  res.json(topics);
});

app.get('/api/subtopics/:topic', async (req, res) => {
  const subtopics = await Question.distinct('subtopic', { topic: req.params.topic });
  res.json(subtopics);
});

app.get('/api/questions', async (req, res) => {
  const { topic, subtopic } = req.query;
  const questions = await Question.find({ topic, subtopic }).limit(10);
  res.json(questions);
});

// --- RESULTS API ---
app.post('/api/submit', auth, async (req, res) => {
  try {
    const { topic, subtopic, score, totalQuestions } = req.body;
    const result = new Result({
      userId: req.user.id,
      topic,
      subtopic,
      score,
      totalQuestions
    });
    await result.save();
    res.json({ message: 'Result saved', result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/history', auth, async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
