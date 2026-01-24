# Docker Commands


docker build .
docker ps -a
docker ps

#On Post Directory

docker build -t mayanksharma/posts
docker run docker.io/mayank/posts
docker logs 86a8807634c9


# Kubectl Commands

doskey k=kubectl $*
k get pods

F:apps\infra\k8s> kubctl apply -f posts.yaml

kubectl get pods

kubectl describe pod posts
kubectl exec -it posts sh
kubectl logs posts
kubectl delete pod posts

kubectl apply -f posts-depl.yaml
kubectl get deployments

# Prefered Steps to make deployments

#1--- Make use leatest tag on your image tag
    kubectl apply -f posts-depl.yaml
    docker build -t mayanksharma/posts .
    
    docker login
    docker images
    docker tag e2b99c0aa1b8 mayank30041995/posts:latest
    docker push mayank30041995/posts:latest
   
    kubectl get deployments
    kubectl rollout  restart deployment posts-depl
    kubectl get pods
    kubectl logs posts-depl-8d9f4f9f4-ttwmd

#  Creating a NodePort Service

   \apps\infra\k8s>dir
   \apps\infra\k8s>kubectl apply -f posts-srv.yaml
   \apps\infra\k8s>kubectl get services
   \apps\infra\k8s>kubectl describe service posts-srv


