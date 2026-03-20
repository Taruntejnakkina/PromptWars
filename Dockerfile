# Stage 1: Build the React Application
FROM node:18-alpine AS build
WORKDIR /app

# Install dependencies first for better caching
COPY package*.json ./
RUN npm install

# Copy source code and build
COPY . .
# If you are using Google Cloud Build, it passes variables during deployment. 
# Make sure your VITE_ variables are available if you are building in CI/CD, 
# or ensure you don't bake sensitive keys into the image.
RUN npm run build

# Stage 2: Serve the application using Nginx
FROM nginx:alpine

# Copy the built files from the build stage to Nginx's default directory
COPY --from=build /app/dist /usr/share/nginx/html

# Cloud Run dynamically provides a port via the PORT environment variable.
# We replace the default Nginx port (80) with this dynamic PORT before starting Nginx.
CMD sed -i -e 's/listen       80;/listen       '"$PORT"';/g' /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'
