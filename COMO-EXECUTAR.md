# Como Executar o Projeto

## Frontend

### Desenvolvimento

1. Navegue até a pasta do frontend:
```bash
cd frontend
```

2. Instale as dependências (se ainda não instalou):
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Acesse o aplicativo em: `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

### Preview do Build

```bash
npm run preview
```

## Próximos Passos

1. **Criar ícones do PWA**: Adicione os ícones nas dimensões especificadas em `frontend/public/icons-readme.md`
2. **Configurar Backend**: Siga as instruções da Etapa 4 do planejamento
3. **Conectar Frontend ao Backend**: Atualizar a variável `VITE_API_URL` no arquivo `.env`

## Estrutura do Projeto

```
gestao-financeira/
├── frontend/
│   ├── public/              # Arquivos públicos e ícones PWA
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/      # Header, Footer, Card
│   │   │   └── sections/    # Seções da landing page
│   │   ├── styles/          # Estilos globais
│   │   ├── App.jsx          # Componente principal
│   │   └── main.jsx         # Entry point
│   └── package.json
├── LICENSE
└── README.md
```

## Tecnologias Utilizadas

- **React 18** - Biblioteca para construção de interfaces
- **Vite** - Build tool moderna e rápida
- **React Icons** - Biblioteca de ícones
- **Vite PWA Plugin** - Suporte a Progressive Web App
