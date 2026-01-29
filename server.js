const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import Schemas
const { userSchema } = require('./dbSchema/schema');
const { blogSchema } = require('./dbSchema/blogSchema');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(cors());
app.use(express.static('public')); // serve frontend files


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

// ✅ Connect to MongoDB
mongoose.connect(`${process.env.DB}`, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected successfully"))
.catch((err) => console.log("❌ MongoDB connection failed:", err));


// ============ SIGNUP ROUTE ============
app.post('/signup', async (req, res) => {
    try {
        const { fName, lName, email, password } = req.body;

        if (!fName || !lName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await userSchema.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "Email already registered" });
        }

        const newUser = new userSchema({ fName, lName, email, password });
        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});


// ============ SIGNIN ROUTE ============
app.post('/signin', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userSchema.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.password !== password) {
            return res.status(401).json({ message: "Invalid password" });
        }

        res.status(200).json({ message: "Login successful", user });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});


// ============ ADD BLOG ROUTE ============
app.post('/add-blog', async (req, res) => {
    try {
        const { blogTitle, blogDescripation, autherName, userEmail  } = req.body;

        if (!blogTitle || !blogDescripation || !autherName || !userEmail) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newBlog = new blogSchema({ blogTitle, blogDescripation, autherName, userEmail });
        await newBlog.save();

        res.status(201).json({ message: "Blog added successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});


// ============ Get blog equal to useremail ============
app.get("/user-blogs/:email", async (req, res) => {
  try {
    const { email } = req.params;
    const blogs = await blogSchema.find({ userEmail: email }); // ✅ filter by user
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});



// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
