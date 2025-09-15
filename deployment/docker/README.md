docker ps -a

Remove a specific container by ID or name:
docker rm <container_id_or_name>

Remove all stopped containers:
docker container prune



docker images


Delete Images:
docker rmi <image_id_or_name>
docker image prune

To remove all images (even used ones) (force removal):
docker rmi -f $(docker images -aq)

Delete all system:
docker system prune


docker network ls
docker network prune


docker volume prune



docker builder prune



6. Remove Everything (Containers, Images, Volumes, Networks, Cache) At Once
docker system prune
docker system prune --all --volumes
docker builder prune --all

