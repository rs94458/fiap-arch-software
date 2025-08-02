# Configuração do Mercado Pago

## Variáveis de Ambiente Necessárias

Para usar a integração real com o Mercado Pago, configure as seguintes variáveis de ambiente:

```env
# Configurações do Mercado Pago
MERCADOPAGO_ACCESS_TOKEN=TEST-1234567890-123456-abcdef123456789-12345678
MERCADOPAGO_PUBLIC_KEY=TEST-12345678-1234-1234-1234-123456789012
MERCADOPAGO_USER_ID=123456789
MERCADOPAGO_POS_ID=TECHPOS01

# URL base para webhooks (produção)
WEBHOOK_BASE_URL=https://sua-aplicacao.com

# Ambiente (development, production)
NODE_ENV=development
```

## Credenciais de Teste

Para desenvolvimento, use as credenciais de teste do Mercado Pago:

### Conta de Teste Vendedor
```
Email: test_user_123456@testuser.com
Senha: qatest123
```

### Conta de Teste Comprador  
```
Email: test_user_654321@testuser.com
Senha: qatest123
```

### Cartões de Teste PIX

Para testar pagamentos PIX no ambiente de sandbox:
- Use qualquer CPF válido
- O pagamento será automaticamente aprovado no ambiente de teste

## URLs Importantes

### Sandbox (Desenvolvimento)
- Base URL: `https://api.mercadopago.com`
- Dashboard: `https://www.mercadopago.com.br/developers/panel`

### Webhook Configuration

Configure o webhook no painel do Mercado Pago:
- URL: `https://sua-aplicacao.com/webhook/mercadopago`
- Eventos: `payment`

## Exemplo de Uso

### 1. Gerar QR Code
```bash
POST /orders/{orderId}/payment-qrcode
```

### 2. Processar Pagamento via Webhook
```bash
POST /webhook/mercadopago
{
  "type": "payment",
  "data": {
    "id": "12345678901"
  }
}
```

### 3. Simular Pagamento (Desenvolvimento)
```bash
POST /webhook/simulate-payment/{orderId}
```

## Estrutura do QR Code

O QR code gerado seguirá o padrão do Mercado Pago para PIX:
```
00020101021243650016COM.MERCADOLIBRE02013063{orderId}52040000530398654{amount}5802BR5909Tech Loja6009SAO PAULO62070503***6304{checksum}
```

## Logs de Monitoramento

O sistema gerará logs específicos para acompanhar pagamentos:
- ✅ QR Code gerado com sucesso
- ✅ Webhook recebido e processado
- ✅ Pagamento confirmado e pedido atualizado
- ❌ Erros de validação ou processamento
