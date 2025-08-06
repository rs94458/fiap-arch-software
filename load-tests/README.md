# Testes de Carga - Locust

## Estrutura

- `locustfile.py` - Script principal do Locust
- `configmap.yaml` - ConfigMap para usar no Kubernetes
- `values-locust.yaml` - Valores customizados para o Helm do Locust

## Como usar

### 1. Aplicar ConfigMap
```bash
kubectl apply -f load-tests/configmap.yaml
```

### 2. Instalar Locust com script customizado
```bash
helm upgrade --install locust deliveryhero/locust \
  -f load-tests/values-locust.yaml \
  --namespace default
```

### 3. Acessar interface do Locust
```bash
kubectl port-forward svc/locust 8089:8089
```

Acesse: http://localhost:8089

### 4. Configurar teste
- **Host**: http://soat-tech-challenge.fiap.svc.cluster.local:3000
- **Users**: 10-1000
- **Spawn rate**: 5-10 users/second

## Cenários de teste

- **get_categories** (30%) - Buscar categorias
- **get_products** (30%) - Buscar produtos  
- **get_customers** (20%) - Buscar clientes
- **create_order** (10%) - Criar pedidos
- **health_check** (10%) - Health check