# Use a specific node version as the base image
FROM node:24-alpine

# Install pnpm globally inside the container
RUN npm install -g pnpm

# Set the working directory inside the container
WORKDIR /app

# Copy only the files needed for installing dependencies
COPY package.json pnpm-lock.yaml ./ 

# Install dependencies using pnpm
RUN pnpm install 

# Copy the rest of the application code
COPY . .

# Generate Prisma client
# This step is necessary if your application uses Prisma ORM
# This way typescript types are generated and available at runtime
RUN pnpm exec prisma generate

# Expose the port the app runs on
EXPOSE 3000

# Build
RUN pnpm build

# Start the application
CMD ["pnpm", "start"]