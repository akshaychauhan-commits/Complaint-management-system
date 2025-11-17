// ===== COMPLAINT MANAGEMENT SYSTEM - BACKEND SERVER =====
// This is a Node.js/Express server with MongoDB integration

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static('public'));

// ===== MONGODB CONNECTION =====
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/complaint-management';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ MongoDB connected successfully'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// ===== SCHEMAS =====
// User Schema
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['student', 'management'],
        default: 'student'
    },
    phone: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Compare password method
userSchema.methods.comparePassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Complaint Schema
const complaintSchema = new mongoose.Schema({
    complaintId: {
        type: String,
        unique: true,
        default: () => `COMP-${Date.now()}`
    },
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['Academic', 'Facility', 'Financial', 'Other'],
        required: true
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    description: {
        type: String,
        required: true
    },
    date: String,
    time: String,
    status: {
        type: String,
        enum: ['New', 'In Progress', 'Resolved', 'Closed'],
        default: 'New'
    },
    photo: String, // Base64 encoded image
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    remarks: String,
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update timestamps
complaintSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Models
const User = mongoose.model('User', userSchema);
const Complaint = mongoose.model('Complaint', complaintSchema);

// ===== JWT TOKEN GENERATION =====
const generateToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET || 'your_secret_key', {
        expiresIn: '24h'
    });
};

// ===== MIDDLEWARE: VERIFY TOKEN =====
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ success: false, message: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

// ===== AUTH ROUTES =====
// Register
app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, password, name, role, phone } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        // Create new user
        const user = new User({
            email,
            password,
            name,
            role: role || 'student',
            phone
        });

        await user.save();

        const token = generateToken(user._id);
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Compare password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const token = generateToken(user._id);
        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ===== COMPLAINT ROUTES =====
// Create complaint
app.post('/api/complaints', verifyToken, async (req, res) => {
    try {
        const { name, email, phone, category, priority, description, date, time, photo } = req.body;
        const studentId = req.userId;

        const complaint = new Complaint({
            studentId,
            name,
            email,
            phone,
            category,
            priority,
            description,
            date,
            time,
            photo
        });

        await complaint.save();

        res.status(201).json({
            success: true,
            message: 'Complaint filed successfully',
            complaint
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get all complaints (with filters)
app.get('/api/complaints', verifyToken, async (req, res) => {
    try {
        const { status, category, priority } = req.query;
        const user = await User.findById(req.userId);

        let query = {};

        // Students see only their complaints
        if (user.role === 'student') {
            query.studentId = req.userId;
        }

        // Apply filters
        if (status) query.status = status;
        if (category) query.category = category;
        if (priority) query.priority = priority;

        const complaints = await Complaint.find(query)
            .populate('studentId', 'name email phone')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: complaints.length,
            complaints
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get single complaint
app.get('/api/complaints/:id', verifyToken, async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('studentId', 'name email phone')
            .populate('assignedTo', 'name email');

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        res.json({ success: true, complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Update complaint
app.put('/api/complaints/:id', verifyToken, async (req, res) => {
    try {
        const { status, assignedTo, remarks } = req.body;
        const user = await User.findById(req.userId);

        // Only management can update
        if (user.role !== 'management') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status, assignedTo, remarks },
            { new: true, runValidators: true }
        );

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        res.json({
            success: true,
            message: 'Complaint updated successfully',
            complaint
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Delete complaint
app.delete('/api/complaints/:id', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.userId);

        // Only management can delete
        if (user.role !== 'management') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const complaint = await Complaint.findByIdAndDelete(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        res.json({
            success: true,
            message: 'Complaint deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ===== STATISTICS ROUTES =====
app.get('/api/statistics', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.userId);

        let query = {};
        if (user.role === 'student') {
            query.studentId = req.userId;
        }

        const total = await Complaint.countDocuments(query);
        const newCount = await Complaint.countDocuments({ ...query, status: 'New' });
        const inProgress = await Complaint.countDocuments({ ...query, status: 'In Progress' });
        const resolved = await Complaint.countDocuments({ ...query, status: 'Resolved' });

        const byCategory = await Complaint.aggregate([
            { $match: query },
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        const byPriority = await Complaint.aggregate([
            { $match: query },
            { $group: { _id: '$priority', count: { $sum: 1 } } }
        ]);

        res.json({
            success: true,
            statistics: {
                total,
                new: newCount,
                inProgress,
                resolved,
                byCategory,
                byPriority
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ===== EXPORT REPORTS =====
app.get('/api/complaints/export/csv', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.userId);

        if (user.role !== 'management') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const complaints = await Complaint.find().populate('studentId', 'name email');

        let csv = 'ID,Name,Email,Category,Priority,Status,Date,Submitted\n';
        complaints.forEach(complaint => {
            csv += `"${complaint.complaintId}","${complaint.name}","${complaint.email}","${complaint.category}","${complaint.priority}","${complaint.status}","${complaint.date}","${complaint.createdAt}"\n`;
        });

        res.header('Content-Type', 'text/csv');
        res.header('Content-Disposition', 'attachment; filename=complaints.csv');
        res.send(csv);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ===== HEALTH CHECK =====
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running', timestamp: new Date() });
});

// ===== ERROR HANDLING =====
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
});

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║  Complaint Management System Backend    ║
║  Server running on port ${PORT}          ║
║  MongoDB: ${MONGODB_URI}     ║
╚════════════════════════════════════════╝
    `);
});

module.exports = app;
