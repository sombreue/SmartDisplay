# Smart Display v0.2

Dashboard responsivo em HTML, CSS e JavaScript com relógio, data, saudação e clima automático.

## Executar localmente
Na pasta do projeto:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000`.

## Localização
- Ao abrir, o navegador solicitará permissão para acessar a localização.
- Em localhost ou em hospedagem HTTPS, a geolocalização funciona.
- Se negar a permissão, use o botão "Tentar novamente" após alterar a permissão do site nas configurações do navegador.
- O clima usa a API pública Open-Meteo, sem chave de API para este uso.

## Estrutura
- `index.html`: estrutura
- `css/style.css`: visual responsivo
- `js/app.js`: relógio, data e saudação
- `js/weather.js`: localização, consulta e atualização do clima

## Observação
A versão 0.2 ainda não é uma PWA instalável e não mantém o clima offline. Isso será tratado em uma etapa posterior.
