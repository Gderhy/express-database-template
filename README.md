# Express.js TypeScript Docker Backend

A modern Express.js backend built with TypeScript, using ES6 import syntax and Docker for containerization.

## Features

- ✅ Express.js with TypeScript
- ✅ ES6 import/export syntax (no require)
- ✅ Docker support with multi-stage builds
- ✅ Development and production configurations
- ✅ Hot reloading in development
- ✅ Security headers with Helmet
- ✅ CORS enabled
- ✅ Environment variable support
- ✅ Health check endpoint

## Quick Start

### Using Docker (Recommended)

1. **Development mode with hot reloading:**
   ```bash
   docker-compose up app
   ```

2. **Production mode:**
   ```bash
   docker-compose up app-prod
   ```

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Available Endpoints

- `GET /` - Welcome message with timestamp
- `GET /health` - Health check endpoint
- `GET /api/users` - Sample API endpoint

## Project Structure

```
.
├── src/
│   └── index.ts          # Main application file
├── dist/                 # Compiled JavaScript (generated)
├── docker-compose.yml    # Docker Compose configuration
├── Dockerfile           # Multi-stage Docker build
├── package.json         # Node.js dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── .env                 # Environment variables
```

## Docker Commands

### Build Images
```bash
# Development image
docker build --target development -t refua-backend-dev .

# Production image
docker build --target production -t refua-backend-prod .
```

### Run Containers
```bash
# Development with volume mounting
docker run -p 3000:3000 -v $(pwd):/usr/src/app refua-backend-dev

# Production
docker run -p 3000:3000 refua-backend-prod
```

## Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=3000
# Add your custom variables here
```

## Scripts

- `npm run dev` - Start development server with hot reloading
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start production server
- `npm run clean` - Remove compiled files

## TypeScript Configuration

The project is configured to use ES6 modules with:
- Modern ES2022 target
- ESNext module system
- Strict type checking
- Import/export syntax (no CommonJS require)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with `docker-compose up app`
5. Submit a pull request

## License

MIT
