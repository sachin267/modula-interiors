# Modula Interiors

## Deployment-ready setup

### Frontend
- Install dependencies: `npm install`
- Build for production: `npm run build`
- Start preview locally: `npm run preview`
- Set environment variable for backend URL:
  - `VITE_API_BASE_URL=https://your-backend-domain.com`

### Backend
- Build the Spring Boot app: `mvn clean package`
- Run locally: `java -jar target/backend-0.0.1-SNAPSHOT.jar`
- Run with production profile:
  - `SPRING_PROFILES_ACTIVE=prod java -jar target/backend-0.0.1-SNAPSHOT.jar`

### Recommended deployment targets
- Frontend: Vercel, Netlify, or any static host
- Backend: Render, Railway, Fly.io, Azure App Service, or AWS Elastic Beanstalk

### Required environment variables
- `PORT` (backend port, usually set by the platform)
- `DATABASE_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

### Health check
- Backend health endpoint: `/health`
- H2 console: `/h2-console` (development only)
