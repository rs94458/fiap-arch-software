# 🍔 **DOCUMENTAÇÃO COMPLETA - CRUD Orders (Arquitetura Hexagonal)**

## **📋 RESUMO EXECUTIVO**
Esta documentação detalha todos os casos de uso do módulo Orders implementado na **arquitetura hexagonal** da branch main, servindo como base para futuras implementações em Clean Architecture.

---

## **🎯 CASOS DE USO IDENTIFICADOS**

### **1. 🍳 API Listar pedidos para cozinha**
- **Endpoint**: `GET /orders/kitchen`
- **Caso de Uso**: `GetKitchenOrdersQuery`
- **Descrição**: Retorna pedidos em andamento ordenados por prioridade operacional
- **Regras de Negócio**:
  - **Prioridade**: `ready` > `preparing` > `received`
  - **Ordenação**: Dentro de cada status, do mais antigo para o mais novo
  - **Filtro**: Exclui status `finished` e `pending`
- **Resposta**: Lista de pedidos priorizados para a cozinha
- **Status HTTP**: 200 OK

### **2. 📝 API Criar um novo pedido**
- **Endpoint**: `POST /orders`
- **Caso de Uso**: `CreateOrderCommand`
- **Payload Exemplo**:
```json
{
  "customerId": "3f69217b-d5a0-4dd3-9005-719277ea325b",
  "items": [
    {
      "productId": "d79e7d79-c087-4597-8c02-304bbf83b407",
      "quantity": 2
    },
    {
      "productId": "5d93ee56-5cc8-4d86-b779-8eb6f29c186e",
      "quantity": 1
    },
    {
      "productId": "f79f4160-e6f0-4458-a287-bdf48b5b4b73",
      "quantity": 2
    }
  ]
}
```
- **Validações**:
  - Produtos devem existir
  - Quantities > 0
  - CustomerId opcional
- **Regras de Negócio**:
  - Status inicial: `pending`
  - Cálculo automático do total
  - Validação de estoque (se implementado)
- **Resposta**: `{ "id": "order-uuid" }`
- **Status HTTP**: 201 Created

### **3. 📄 API Listar todos os pedidos**
- **Endpoint**: `GET /orders?paymentStatus={status}`
- **Caso de Uso**: `GetOrdersQuery`
- **Query Parameters**:
  - `paymentStatus`: `pending | received | preparing | ready | finished`
  - Opcional - sem filtro retorna todos
- **Regras de Negócio**:
  - Filtro por status de pagamento/processamento
  - Ordenação padrão por data de criação
- **Resposta**: Lista de pedidos filtrados
- **Status HTTP**: 200 OK

### **4. 🔍 API Buscar pedido por ID**
- **Endpoint**: `GET /orders/:id`
- **Caso de Uso**: `GetOrderQuery`
- **Parâmetros**: 
  - `id`: UUID do pedido
- **Regras de Negócio**:
  - Retorna dados completos do pedido
  - Inclui items, totais, status, pagamento
- **Resposta**: Objeto completo do pedido
- **Status HTTP**: 200 OK | 404 Not Found

### **5. 💳 API Gerar QR code de pagamento**
- **Endpoint**: `POST /orders/:id/payment-qrcode`
- **Caso de Uso**: `GetOrderPaymentQrcodeQuery`
- **Integração**: Mercado Pago Gateway
- **Regras de Negócio**:
  - Pedido deve estar em status `pending`
  - Gera QR Code para pagamento via Mercado Pago
  - Webhook processará confirmação
- **Resposta**:
```json
{
  "in_store_order_id": "cd8fce34-5045-43f2-96ff-ab36b717bbad",
  "qr_data": "00020101021243650016COM.MERCADOLIBRE..."
}
```
- **Status HTTP**: 201 Created | 404 Not Found

### **6. 🔄 API Iniciar preparação do pedido**
- **Endpoint**: `PATCH /orders/:id/prepare`
- **Caso de Uso**: `UpdateOrderStatusCommand`
- **Transição**: `received` → `preparing`
- **Regras de Negócio**:
  - Pedido deve ter pagamento confirmado (`received`)
  - Não permite preparar pedidos `pending` ou já em preparação
- **Resposta**: Status atualizado
- **Status HTTP**: 200 OK | 400 Bad Request | 404 Not Found

### **7. ✅ API Finalizar preparação do pedido**
- **Endpoint**: `PATCH /orders/:id/finalize`
- **Caso de Uso**: `UpdateOrderStatusCommand`
- **Transição**: `preparing` → `ready`
- **Regras de Negócio**:
  - Pedido deve estar em preparação (`preparing`)
  - Marca como pronto para entrega
- **Resposta**: Status atualizado
- **Status HTTP**: 200 OK | 400 Bad Request | 404 Not Found

### **8. 🚚 API Marcar pedido como entregue**
- **Endpoint**: `PATCH /orders/:id/deliver`
- **Caso de Uso**: `UpdateOrderStatusCommand`
- **Transição**: `ready` → `finished`
- **Regras de Negócio**:
  - Pedido deve estar pronto (`ready`)
  - Finaliza o ciclo do pedido
- **Resposta**: Status atualizado
- **Status HTTP**: 200 OK | 400 Bad Request | 404 Not Found

---

## **🔄 FLUXO DE ESTADOS**

```
pending → [pagamento] → received → [preparar] → preparing → [finalizar] → ready → [entregar] → finished
```

### **Estados Detalhados**:
- **`pending`**: Aguardando pagamento
- **`received`**: Pagamento confirmado, aguardando preparação
- **`preparing`**: Em preparação na cozinha  
- **`ready`**: Pronto para entrega
- **`finished`**: Entregue ao cliente

---

## **🎯 EVENTOS E INTEGRAÇÕES**

### **Webhook Mercado Pago**
- **Endpoint**: `POST /webhook/mercadopago`
- **Caso de Uso**: `ProcessMercadoPagoWebhookCommand`
- **Evento**: `PaymentReceivedHandler`
- **Fluxo**: Pagamento confirmado → Status `pending` → `received`

---

## **🏗️ ARQUITETURA HEXAGONAL - ESTRUTURA**

### **Domain Layer**
- `Order` (Aggregate Root)
- `OrderItem` (Entity)
- `OrderStatus` (Value Object)
- `OrderFactory` (Factory)

### **Application Layer**
- **Commands**: `CreateOrderCommand`, `UpdateOrderStatusCommand`
- **Queries**: `GetOrdersQuery`, `GetOrderQuery`, `GetKitchenOrdersQuery`, `GetOrderPaymentQrcodeQuery`
- **Events**: `PaymentReceivedHandler`
- **Service**: `OrdersService` (Orchestrator)

### **Infrastructure Layer**
- **Persistence**: PostgreSQL + TypeORM
- **External**: Mercado Pago Integration
- **Read Models**: Materialized Views

### **Presentation Layer**
- **Controller**: `OrdersController` (HTTP Endpoints)
- **DTOs**: Request/Response objects
- **Validation**: Class-validator decorators

---

## **📊 PONTOS DE ATENÇÃO PARA CLEAN ARCHITECTURE**

### **1. Separação CQRS Mais Rigorosa**
- **Atual**: Service centralizado
- **Ideal**: Commands e Queries separados

### **2. Event Sourcing Potencial**
- **Atual**: Estado simples
- **Evolução**: Histórico de mudanças de status

### **3. Business Rules Explícitas**
- **Atual**: Lógica espalhada
- **Ideal**: Rules como objetos de domínio

### **4. Validações de Domínio**
- **Atual**: Controller/Service
- **Ideal**: Entidades de domínio

---

## **✅ CHECKLIST DE MIGRAÇÃO**

- [x] **Create Order**: Implementado e funcional
- [x] **List Orders**: Com filtros por status  
- [x] **Get Order**: Busca individual
- [x] **Kitchen Orders**: Priorização automática
- [x] **Payment QR Code**: Integração Mercado Pago
- [x] **Status Transitions**: Fluxo completo de estados
- [x] **Webhook Integration**: Processamento de pagamentos
- [x] **Error Handling**: Tratamento de exceções
- [x] **API Documentation**: Swagger completo

---

## **🎯 PRÓXIMOS PASSOS**

1. **Migrar para Clean Architecture** mantendo todos os casos de uso
2. **Implementar CQRS rigoroso** com separação clara
3. **Adicionar Event Sourcing** para auditoria
4. **Melhorar Business Rules** como objetos de domínio
5. **Otimizar Performance** com read models dedicados
