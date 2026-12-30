# Use the official Node.js lightweight image
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files first and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of your app (server.js, HTML, CSS, images)
COPY . .

# Tell Docker which port your Express server uses
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]