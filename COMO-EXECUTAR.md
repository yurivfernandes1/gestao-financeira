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

## Backend

### Desenvolvimento

1. Navegue até a pasta do backend:
```bash
cd backend
```

2. Ative o ambiente virtual:
```bash
source .venv/bin/activate
```

3. Instale as dependências (se ainda não instalou):
```bash
pip install -r requirements.txt
```

4. Execute as migrações do banco de dados:
```bash
python manage.py migrate
```

5. Crie um superusuário (opcional):
```bash
python manage.py createsuperuser
```

6. Inicie o servidor de desenvolvimento:
```bash
python manage.py runserver
```

7. Acesse a API em: `http://localhost:8000/api/`

8. Acesse o admin em: `http://localhost:8000/admin/`

## Próximos Passos

1. **Criar ícones do PWA**: Adicione os ícones nas dimensões especificadas em `frontend/public/icons-readme.md`
2. **Desenvolver Apps Django**: Criar apps para receitas, despesas, metas, etc.
3. **Implementar Endpoints da API**: Criar serializers, views e rotas
4. **Conectar Frontend ao Backend**: O frontend já está configurado para se conectar ao backend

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
├── backend/
│   ├── .venv/               # Ambiente virtual Python
│   ├── core/                # Configurações do Django
│   ├── manage.py            # Utilitário do Django
│   ├── requirements.txt     # Dependências Python
│   └── .env                 # Variáveis de ambiente
├── LICENSE
└── README.md
```

## Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca para construção de interfaces
- **Vite** - Build tool moderna e rápida
- **React Icons** - Biblioteca de ícones
- **Vite PWA Plugin** - Suporte a Progressive Web App

### Backend
- **Python 3.8+** - Linguagem de programação
- **Django 4.2** - Framework web
- **Django REST Framework** - Toolkit para APIs REST
- **Django CORS Headers** - Gerenciamento de CORS
- **Python Decouple** - Gerenciamento de variáveis de ambiente
