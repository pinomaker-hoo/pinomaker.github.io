---
title: "A Simple Deployment with Minikube"
description: "Cuvernets are made up of an original master nod and more than one walker nod, but it is not easy for individuals to create a platform with two nodes for simple testing."
pubDate: "2023-10-24T01:15:22+09:00"
category: "DevOps/Kubernetes"
tistoryId: 153
---

<figure class="alignCenter">
        <img alt="Easy to distribute in Minikube. — Image 1" decoding="async" loading="lazy" src="/tistory/153/1.jpg"/>
</figure>

<h3><b><span>Minikube</span></b></h3>

<p><span>Cuvernets are made up of an original master nod and more than one walker nod, but it is not easy for individuals to create a platform with two nodes for simple testing.</span></p>

<p><span>Minikube provides a single walking nod for some features and development and distribution of the Master Node, helping you create a simple Cuvernity platform environment even on your personal PC.</span></p>

<p>Today we will learn about how to use Minikube on the M2 MacBook.</p>

<h3><b>Installing Minikube and kubectl</b></h3>

<p>First, use the homebrew to install a minikube.</p>

```bash
brew install minikube
```

<p>Finish the installation and use the command below to make sure the installation is done well.</p>

```bash
minikube version
```

<figure>
        <img alt="Easy to distribute in Minikube. — Image 2" decoding="async" loading="lazy" src="/tistory/153/2.png"/>
</figure>

<p>Now let’s install Kubectl. </p>

<p>Kubectl is the abbreviation of Kubernetes control, the CLI command tool of Kubernetes. It can be used by sending orders to the kubernetes cluster.</p>

```bash
brew install kubectl
```

<h3><b>Minikube is running.</b></h3>

<p>For Minikube to run, you need a virtual driver; Hyperkit, Hyper-V, VM, and Docker, M1, M2 MacBook is only available with Docker drivers. </p>

<p>Then enter the command below to run Minikube.</p>

```bash
minikube start --driver=docker
```

<figure>
        <img alt="Easy to distribute in Minikube. — Image 3" decoding="async" loading="lazy" src="/tistory/153/3.png"/>
</figure>

<p>Now, checking the container that is returning, you can see that k8s-minikube is returning.</p>

<figure class="alignCenter">
        <img alt="Easy to distribute in Minikube. — Image 4" decoding="async" loading="lazy" src="/tistory/153/4.png"/>
</figure>

<h3><b>Run containers using Minikube Dashboard</b></h3>

<p>Minikube offers its own GUI Dashboard. Let’s use it to distribute the container in Minikube.</p>

<p>First, use the command below to activate Minikube Dashboard.</p>

```bash
minikube dashboard
```

<figure>
        <img alt="Easy to distribute in Minikube. — Image 5" decoding="async" loading="lazy" src="/tistory/153/5.png"/>
</figure>

<figure class="alignCenter">
        <img alt="Easy to distribute in Minikube. — Image 6" decoding="async" loading="lazy" src="/tistory/153/6.png"/>
</figure>

<p>Once the distribution is completed, the Minikube Dashboard is activated and you can access the web. Click the + button that appears at the top right and try distributing the container now.</p>

<figure class="alignCenter">
        <img alt="Easy to distribute in Minikube. — Image 7" decoding="async" loading="lazy" src="/tistory/153/7.png"/>
</figure>

<p>I’m going to test using the Image of Docker hub that I personally have. You may also try to select one of the Docker Images.</p>

<p>The important thing is portfolios. I used the port 80 inside of the container and when I entered the port 80 from the outside, I set it to be powered by the port 80 inside of the container.</p>

<figure class="alignCenter">
        <img alt="Easy to distribute in Minikube. — Image 8" decoding="async" loading="lazy" src="/tistory/153/8.png"/>
</figure>

<p>With time, you can check that the distribution is completed on Dashboard. </p>

<p>However, the access is not yet possible. </p>

<p><span>For cloud providers that support load balancer, external IP addresses are provided to allow access to the service. from minikube<span> </span></span>LoadBalancer<span>Type of<span> </span></span>minikube service<span><span> </span>You can access the service through command.</span></p>

<p><span>Thus, using the command below, it provides externally accessible ports and Public IP.</span></p>

<figure class="alignCenter">
        <img alt="Easy to distribute in Minikube. — Image 9" decoding="async" loading="lazy" src="/tistory/153/9.png"/>
</figure>

<p>Now we can access the containers we have distributed through http://127.0.0.1:57425.</p>

<p>Access is good.</p>

<figure class="alignCenter">
        <img alt="Easy to distribute in Minikube. — Image 10" decoding="async" loading="lazy" src="/tistory/153/10.png"/>
</figure>
