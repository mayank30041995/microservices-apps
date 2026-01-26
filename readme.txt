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


#  Accessing NodePort Services Posts and Event Bus
   \apps\event-bus>docker build -t mayanksharma/event-bus . 
   \apps\event-bus>docker tag 1a16c93ecccec977bdb4bf6de4877aa91ea0ec902242cc0dd57ddd52f8018545 mayank30041995/event-bus:latest
   \apps\event-bus>docker push mayank30041995/event-bus:latest

   \apps\infra\k8s>kubectl apply -f event-bus-depl.yaml
   \apps\infra\k8s>kubectl get pods
   

#  Adding ClusterIP Services

    F:\meadionodejs\microservices\apps\infra\k8s>kubectl apply -f event-bus-depl.yaml
    deployment.apps/event-bus-depl unchanged
    service/event-bus-srv created

   F:\meadionodejs\microservices\apps\infra\k8s>kubectl get pods

    NAME                              READY   STATUS             RESTARTS       AGE
    event-bus-depl-559bc5457b-52cs7   0/1     ImagePullBackOff   0              18m
    posts                             1/1     Running            1 (175m ago)   23h
    posts-depl-8d9f4f9f4-ttwmd        1/1     Running            0              130m

  F:\meadionodejs\microservices\apps\infra\k8s>kubectl get services


  F:\meadionodejs\microservices\apps\infra\k8s>kubectl apply -f posts-depl.yaml
    deployment.apps/posts-depl unchanged
    service/posts-clusterip-srv created

  F:\meadionodejs\microservices\apps\infra\k8s>kubectl get services
    NAME                  TYPE        CLUSTER-IP       EXTERNAL-IP   PORT(S)          AGE
    event-bus-srv         ClusterIP   10.103.124.25    <none>        4005/TCP         8m2s
    kubernetes            ClusterIP   10.96.0.1        <none>        443/TCP          7d
    posts-clusterip-srv   ClusterIP   10.111.135.200   <none>        4005/TCP         12s
    posts-srv             NodePort    10.104.170.106   <none>        4000:32089/TCP   103m

   

# Updating Services Addresses

\apps\event-bus>docker build -t mayank30041995/event-bus .
                docker tag 748df6761f407470ff1573caa533b7ffef2a8f15e49b5c669af6a6d6ecf917b9 mayank30041995/event-bus:latest
                docker push mayank30041995/event-bus:latest

\apps\posts>docker build -t mayank30041995/posts .
           >docker tag 005046d3ac2b95e115e06f8e8ed1c046830f903db1a3ceff612310736a938d95 mayank30041995/posts:latest
\apps\posts>kubectl get deloyments
\apps\posts>kubectl rollout restart deployment posts-depl
\apps\posts>kubectl rollout restart deployment event-bus-depl
\apps\posts>kubectl get pods
            kubectl logs event-bus-depl-78dbdc44c9-mjt6p  
            kubectl get svc
            kubectl get svc posts-srv

\apps\comments> docker build -t mayank30041995/comments .
\apps\comments> docker push mayank30041995/comments

\apps\query> docker build -t mayank30041995/query .
\apps\comments> docker push mayank30041995/query

\apps\query> docker build -t mayank30041995/moderation .
\apps\comments> docker push mayank30041995/moderation


\apps\infra\k8s>kubectl apply -f .
                kubectl describe pod  query-depl-6bd8798d58-kgq9k

\infra\k8s>kubectl get deployment
\infra\k8s>kubectl rollout restart deployment  event-bus-depl


\infra\k8s>kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.1/deploy/static/provider/baremetal/deploy.yaml
           kubectl get pods -n ingress-nginx
           
\infra\k8s>kubectl apply -f ingress-srv.yaml


Windows + Docker Desktop me sometimes 192.168.65.3 se bhi direct connect nahi hota → tab port-forward use karo:
🔹 Step 1: Check ingress controller pod
kubectl get pods -n ingress-nginx -o wide

kubectl get ingress
kubectl port-forward svc/posts-clusterip-srv 4000:4000
kubectl port-forward svc/client-srv 3000:3000
kubectl port-forward svc/query-srv 4002:4002

Fir browser me visit karo:

http://localhost:4000/posts


kubectl delete pod client-depl-96f45d448-z5bb2


docker build --no-cache -t mayank30041995/client .  
docker push mayank30041995/client
kubectl rollout restart deployment client-depl      
docker rmi c763812a4530 



kubectl apply -f client-depl.yaml
kubectl delete pod -l app=client
kubectl logs -f deployment/client-depl




kubectl get svc -n ingress-nginx
netstat -ano | findstr ":80"
kubectl get pods -n ingress-nginx
curl -H "Host: localhost" http://localhost:30500

kubectl get ingress
kubectl describe ingress ingress-srv
kubectl logs -n ingress-nginx <controller-pod-name>
kubectl -n ingress-nginx edit svc ingress-nginx-controller

http://localhost:30500/



Step 2 — Reinstall ingress-nginx (Recommended official method)

Run this exact command:

kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.9.5/deploy/static/provider/cloud/deploy.yaml

F:\meadionodejs\microservices\apps\infra\k8s>kubectl get pods -n ingress-nginx
NAME                                        READY   STATUS      RESTARTS   AGE
ingress-nginx-admission-create-hngpw        0/1     Completed   0          16m
ingress-nginx-admission-patch-vnr8q         0/1     Completed   1          16m
ingress-nginx-controller-679bdfb778-n68mc   1/1     Running     0          16m

F:\meadionodejs\microservices\apps\infra\k8s>kubectl get svc -n ingress-nginx
NAME                                 TYPE           CLUSTER-IP       EXTERNAL-IP   PORT(S)                      AGE
ingress-nginx-controller             LoadBalancer   10.101.230.148   localhost     80:32353/TCP,443:30168/TCP   17m
ingress-nginx-controller-admission   ClusterIP      10.110.212.56    <none>        443/TCP                      17m

F:\meadionodejs\microservices\apps\infra\k8s>kubectl apply -f ingress-srv.yaml
ingress.networking.k8s.io/ingress-srv unchanged


F:\meadionodejs\microservices\apps\infra\k8s>kubectl logs -n ingress-nginx deploy/ingress-nginx-controller
F:\meadionodejs\microservices\apps\infra\k8s>kubectl logs deploy/client-depl
                                             kubectl describe ingress ingress-srv


kubectl get nodes -o wide
kubectl get ingress -A
kubectl describe ingress ingress-srv -n default


skaffold dev



docker build --no-cache -t mayank30041995/client .
docker push mayank30041995/client  
kubectl logs deploy/client-depl
kubectl describe svc client-srv
kubectl exec -it deploy/client-depl -- wget -qO- http://localhost
kubectl describe svc client-srv

kubectl exec -it deploy/client-depl -- sh



kubectl rollout restart deployment client-depl
kubectl logs deploy/client-depl
kubectl exec -it deploy/client-depl -- curl -I http://localhost

kubectl logs deploy/client-depl

kubectl get svc -n ingress-nginx
kubectl get ingress ingress-srv -o yaml



kubectl port-forward -n ingress-nginx svc/ingress-nginx-controller 80:80
