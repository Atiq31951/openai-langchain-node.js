# Latest Node.js image from the official Node.js Docker image repository and copy from local and src folder to /app folder
FROM node:latest
COPY . /app
EXPOSE 3000
WORKDIR /app
CMD ["node", "index.js"]
