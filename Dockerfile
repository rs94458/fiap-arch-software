# Use the official Node.js image as the base image
FROM node:20

# Set timezone environment variable
ENV TZ=America/Sao_Paulo

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install the application dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Build the NestJS application
RUN npm run build

# Verify build output
RUN ls -la dist/

# Expose the application port
EXPOSE 3000

# Command to run the application
<<<<<<< HEAD
CMD ["node", "dist/src/main"]
=======
CMD ["npm", "run", "start:prod"]
>>>>>>> b47289c3d64cb9daacaf739384d373e1dbefbf2f
