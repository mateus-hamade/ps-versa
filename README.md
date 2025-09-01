## ⚙️ Instalação

Clone o repositório:

```bash
git clone https://github.com/mateus-hamade/ps-versa
cd ps-versa
```

Instale as dependências:
```
composer install
npm install
```

Gere o .env:
```
cp .env.example .env
php artisan key:generate
```

Altere a url:
```
APP_URL=http://localhost:8000
```

Instacie o SQLite:
```
php artisan migrate
```

Inicie o servidor:
```
composer run dev
```
