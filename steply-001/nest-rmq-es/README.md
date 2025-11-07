# 🚀 NestJS + RabbitMQ + Elasticsearch (Tutorial Completo)

Este repositório demonstra a integração **NestJS**, **RabbitMQ** e **Elasticsearch** de forma simples, ideal para vídeo-aulas e demonstrações.

O projeto possui:
- Log estruturado no **Elasticsearch**
- Mensageria básica no **RabbitMQ**
- API mínima em **NestJS**

---

## 🧠 Objetivo do vídeo

Ensinar os conceitos básicos de:
1. Logs estruturados e observabilidade
2. Comunicação assíncrona com filas (RabbitMQ)
3. Integração prática com NestJS

---

## ⚙️ Pré-requisitos

- Node.js 20+
- npm ou yarn
- Elasticsearch 8+ instalado localmente
- RabbitMQ 3.13+ instalado localmente

Verifique se estão rodando:

```bash
curl http://localhost:9200
# Deve responder com JSON do Elasticsearch

sudo systemctl status rabbitmq-server
# Deve estar ativo (running)
```

## Downloads

```
wget https://artifacts.elastic.co/downloads/elasticsearch/elasticsearch-9.2.0-linux-x86_64.tar.gz 
wget https://artifacts.elastic.co/downloads/elasticsearch/elasticsearch-9.2.0-linux-x86_64.tar.gz.sha512 shasum -a 512 -c elasticsearch-9.2.0-linux-x86_64.tar.gz.sha512 
tar -xzf elasticsearch-9.2.0-linux-x86_64.tar.gz 
cd elasticsearch-9.2.0/

wget https://artifacts.elastic.co/downloads/kibana/kibana-9.2.0-linux-x86_64.tar.gz
tar -xzf kibana-9.2.0-linux-x86_64.tar.gz
cd kibana-9.2.0

```

# dependências Erlang
```
sudo apt update
sudo apt install -y erlang-base erlang-asn1 erlang-crypto erlang-ssl erlang-public-key erlang-mnesia erlang-inets erlang-os-mon erlang-runtime-tools

```

# repositório oficial RabbitMQ
```

echo "deb https://dl.cloudsmith.io/public/rabbitmq/rabbitmq-server/deb/ubuntu any main" | sudo tee /etc/apt/sources.list.d/rabbitmq.list
curl -1sLf https://dl.cloudsmith.io/public/rabbitmq/rabbitmq-server/gpg.key | sudo gpg --dearmor -o /usr/share/keyrings/rabbitmq.gpg
echo "deb [signed-by=/usr/share/keyrings/rabbitmq.gpg] https://dl.cloudsmith.io/public/rabbitmq/rabbitmq-server/deb/ubuntu any main" | sudo tee /etc/apt/sources.list.d/rabbitmq.sources.list

sudo apt update
sudo apt install -y rabbitmq-server

```

## Painel RabbitMQ

http://localhost:15672
user: guest
password: guest

## Fontes

https://www.rabbitmq.com/docs/install-debian?utm_source=chatgpt.com

https://www.elastic.co/docs/deploy-manage/deploy/self-managed/local-development-installation-quickstart

https://www.elastic.co/docs/deploy-manage/deploy/self-managed/install-kibana-from-archive-on-linux-macos


