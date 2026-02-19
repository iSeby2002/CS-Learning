const express = require('express');
const cors = require('cors');
const app = express();
const sequelize = require('./config/database');
const generalRoutes = require('./routes/generalRoutes');
const studentRoutes = require('./routes/studentRoutes');
const professorRoutes = require('./routes/professorRoutes');
require('dotenv').config();


require('./entities/associations');

// Permission for all origins
app.use(cors());

// Middlewares
app.use(express.json());

// Routes
app.use('/api', generalRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/professor', professorRoutes);

sequelize.sync().then(() => {
    app.listen(process.env.PORT, () =>
        console.log(`Server runs on port: ${process.env.PORT}`)
    );
});
