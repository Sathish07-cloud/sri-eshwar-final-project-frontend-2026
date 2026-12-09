
# Stage 1: Build React application
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# Stage 2: Serve using Nginx
FROM nginx:alpine AS production

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]




# Important Docker Commands
# Command	Description
# docker --version	--->Check Docker version
# docker pull nginx	Download a Docker image
# docker images --->	List available images
# docker build -t myapp .--->	Build a Docker image
# docker run -d -p 3000:3000 myapp	--->Run a container
# docker ps --->	List running containers
# docker ps -a  --->	List all containers
# docker stop container_id	--->Stop a container
# docker start container_id	 ---->Start a container
# docker logs container_id   ---->	View container logs
# docker rm container_id --->	Remove a container