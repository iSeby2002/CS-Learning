const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth.config');


function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

    if (!token) return res.status(401).json({ message: 'Token missing.' });

    jwt.verify(token, authConfig.secret, (err, user) => {
        if (err) return res.status(403).json({ message: 'Token invalid or expired.' });
        req.user = user; // user.id, user.role, etc.
        next();
    });
}

module.exports = authenticateToken;
