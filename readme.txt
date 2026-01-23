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