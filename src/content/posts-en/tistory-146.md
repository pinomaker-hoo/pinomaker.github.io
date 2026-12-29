---
title: "Setting Up MySQL Replication with Docker: A Primary and a Read Replica"
description: "Replication means literally operating a replicated database server in real time, the original server is master server, and the server that copies and uses it is called slave server."
pubDate: "2023-10-09T00:49:41+09:00"
category: "Database/MySQL"
tistoryId: 146
tags: ["Master", "slave", "MySQL", "replication", "Docker"]
---

<figure class="alignCenter">
        <img alt="Use Docker to implement Replication in MySQL Write (master), Read (slave). — Image 1" decoding="async" loading="lazy" src="/tistory/146/1.png"/>
</figure>

<h3><b>The Replication?</b></h3>

<p>Replication means literally operating a replicated database server in real time, the original server is master server, and the server that copies and uses it is called slave server.</p>

<p>Inserts, UPDATE, DELETE, etc. send requests to the master server, searches such as SELECT are common to send and use requests to the slave server, and the master server keeps the same status as receiving requests to the slave server in real time.</p>

<p>The reason for using Replication is in the stability of data to separate the Divi server to reduce the burden on the Divi server.</p>

<p>Now we use Docker to configure Replication Mysql.</p>

<h4><b>0. The project is organized</b></h4>

```bash
├── docker-compose.yml
├── master
│   └── my.cnf
└── slave
    └── my.cnf
```

<p>We will use docker-compose to extract two docker containers, and my.cnf of each master and slave file is MySQL config file.</p>

<h4><b>1. The my.cnf</b></h4>

```bash
# master/my.cnf

[mysqld]
log_bin = mysql-bin # Log 파일
server-id = 10 # server-id, 겹치면 안 됨.
default_authentication_plugin=mysql_native_password
```

```bash
# slave/my.cnf

[mysqld]
log_bin = mysql-bin
server-id = 11
relay_log = /var/lib/mysql/mysql-relay-bin
log_slave_updates = 1
read_only = 1
default_authentication_plugin=mysql_native_password
```

<p>As you see above, you can create the settings file of mysql and copy the files you have created and use. If you have the option you want, you can add it.</p>

<h4><b>2. Configuration of docker-compose.yml</b></h4>

```bash
# docker-compose.yml

version: "3"
services:
  db-master:
    image: mysql:8.0
    restart: always
    environment:
      MYSQL_DATABASE: "db"
      MYSQL_USER: "admin"
      MYSQL_PASSWORD: "qwer1595@!"
      MYSQL_ROOT_PASSWORD: "qwer1595@!"
    ports:
      - "3307:3306"
    volumes:
      - my-db-master:/var/lib/mysql
      - my-db-master:/var/lib/mysql-files
      - ./master/my.cnf:/etc/mysql/my.cnf
    networks:
      - net-mysql

  db-slave:
    image: mysql:8.0
    restart: always
    environment:
      MYSQL_DATABASE: "db"
      MYSQL_USER: "admin"
      MYSQL_PASSWORD: "qwer1595@!"
      MYSQL_ROOT_PASSWORD: "qwer1595@!"
    ports:
      - "3308:3306"
    volumes:
      - my-db-slave:/var/lib/mysql
      - my-db-slave:/var/lib/mysql-files
      - ./slave/my.cnf:/etc/mysql/my.cnf
    networks:
      - net-mysql

volumes:
  my-db-master:
  my-db-slave:

networks:
  net-mysql:
    driver: bridge
```

<p>I use ports each 3307 and 3308, but I can regulate ports and username, etc. as people are comfortable. Now that the configuration is complete, you need to run the docker-compose and connect inside and set up.</p>

<h4><b>3. Docker-compose after running changes to mySQL settings</b></h4>

<p>Open the terminal in the project’s root directory and then run the container using the command below.</p>

```bash
docker-compose up -d
```

<figure class="alignCenter">
        <img alt="Use Docker to implement Replication in MySQL Write (master) and Read (slave). — Image 2" decoding="async" loading="lazy" src="/tistory/146/2.png"/>
</figure>

<p>Check the IP of the master db container before setting up.</p>

```bash
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' [container name]
```

<figure class="alignCenter">
        <img alt="Use Docker to implement Replication in MySQL Write (master), Read (slave). — Image 3" decoding="async" loading="lazy" src="/tistory/146/3.png"/>
</figure>

<p>You need to remember the outgoing container IP well, connect to the master db container and learn more about the information you need.</p>

```bash
# container 접속
docker exec -it [container name] bash

# mysql 접속
mysql -u root -p
```

<p>Using the command above, you can access the container and then connect to the mysql server. The password when you access a mysql server is the root password set in docker-compose.yml.</p>

<p>After that, if you enter the command below, you can get information about the file and position I want, and let’s remember this as well as IP.</p>

```bash
SHOW MASTER STATUS;
```

<figure class="alignCenter">
        <img alt="Use Docker to implement Replication in MySQL Write (master) and Read (slave). — Image 4" decoding="async" loading="lazy" src="/tistory/146/4.png"/>
</figure>

<p>Now go out of the master db and access the slave db. The way of access is the same.</p>

<p>Now you have three orders.</p>

```bash
CHANGE MASTER TO MASTER_HOST='172.22.0.2', MASTER_USER='root', MASTER_PASSWORD='password', MASTER_LOG_FILE='mysql-bin.000013', MASTER_LOG_POS=0, GET_MASTER_PUBLIC_KEY=1;

start slave;

show slave status\G;
```

<p>When running the CHANGE command above, you need to enter the information of the Master container obtained in advance. MASTER_HOST, MASTER_LOG_FILE and MASTER_LOG_POS have to place a file. In addition, if the Password is placed with a pre-set value, it ends.</p>

<p>When you write the show slave status\G command, the important point to come out as below is that both Slave_IO_Running and Slave_SQL_Running must be Yes.</p>

<figure class="alignCenter">
        <img alt="Use Docker to implement Replication in MySQL Write (master), Read (slave). — Image 5" decoding="async" loading="lazy" src="/tistory/146/5.png"/>
</figure>

<p>Now that you create a database on Master DB, you can also verify what it generates in Slave DB.</p>

<p>The Resistance</p>

<p><a href="https://github.com/huisam/mysql-master-slave" rel="noopener" target="_blank">https://github.com/huisam/mysql-master-slave</a></p>
