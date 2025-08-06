// Configure dotenv FIRST, before any other imports
import dotenv from 'dotenv';
dotenv.config(); // Load environment variables

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { welcomeController } from 'controllers/welcome/welcome.controller';
import { dbService } from 'externals/db/services/db-connection.service';


const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Routes
app.get('/', welcomeController);

// Initialize database connection
const initializeApp = async () => {
  try {
    // Test database connection on startup
    const isDbConnected = await dbService.connect();
    if (!isDbConnected) {
      console.warn('⚠️  Database connection failed, but server will continue...');
    }
  } catch (error) {
    console.error('❌ Database initialization error:', error);
  }

  // Start server
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
  });
};

// Start the application
initializeApp().catch(console.error);

export default app;
