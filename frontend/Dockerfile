FROM node:22-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy application code
COPY . .

# Copy your production env file so Vite uses it during the build!
COPY .env.production .env

# Build the React app
RUN npm run build

# Install a simple static file server
RUN npm install -g serve

# Expose port 80 (or 5173/3000 if you prefer)
EXPOSE 80

# Serve the 'dist' directory on port 80
CMD ["serve", "-s", "dist", "-l", "80"]
