# API Orders - Listagem por Status

## Endpoint: GET /orders

### Parâmetros de Query

| Parâmetro | Tipo | Obrigatório | Valores Permitidos | Descrição |
|-----------|------|-------------|-------------------|-----------|
| `status` | string | Não | `received`, `preparing`, `ready`, `finished`, `all` | Filtro por status do pedido |

### Opções de Status (Lista Fixa)

1. **`received`** - Pedidos Criados (aguardando pagamento)
   - Retorna pedidos com status interno: `pending`

2. **`preparing`** - Pedidos com pagamento aprovado (em preparação)
   - Retorna pedidos com status interno: `received`

3. **`ready`** - Pedidos prontos para entrega
   - Retorna pedidos com status interno: `preparing`

4. **`finished`** - Pedidos finalizados/entregues
   - Retorna pedidos com status interno: `ready`

5. **`all`** - Todos os pedidos (padrão)
   - Retorna todos os pedidos independente do status

### Exemplos de Uso

```bash
# Listar pedidos criados (aguardando pagamento)
GET /orders?status=received

# Listar pedidos em preparação
GET /orders?status=preparing  

# Listar pedidos prontos
GET /orders?status=ready

# Listar pedidos finalizados
GET /orders?status=finished

# Listar todos os pedidos
GET /orders?status=all
# ou simplesmente
GET /orders
```

### Resposta

```json
[
  {
    "id": "uuid",
    "customerId": "uuid-or-null",
    "status": "received",
    "total": 25.50,
    "items": [...],
    "transactionCode": null,
    "paidAt": null,
    "amountPaid": null
  }
]
```

### Documentação Swagger

No Swagger UI, o parâmetro `status` aparecerá como um dropdown com apenas as 5 opções válidas:
- received
- preparing  
- ready
- finished
- all

Isso garante que apenas valores válidos sejam enviados para a API.
