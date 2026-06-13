FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy all static assets and server files from the host
COPY . .

# Expose port 8090 (same as the local server)
EXPOSE 8090

# Start the Node.js server
CMD ["node", "server.js"]
