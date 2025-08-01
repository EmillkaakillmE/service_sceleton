![ts](https://badgen.net/badge/-/TypeScript?icon=typescript&label=4.8&labelColor=blue&color=555555)
![nodejs](https://badgen.net/badge/-/NodeJS?icon=&label=16.19&labelColor=blue&color=555555)
![expressjs](https://badgen.net/badge/-/ExpressJS?icon=&label=JS&labelColor=blue&color=555555)
![typeorm](https://badgen.net/badge/-/TypeORM?icon=typescript&label=&labelColor=blue&color=555555)

# Описание

Тестовый микросервис на NodeJS + ExpressJS + TypeORM

# Переменные окружение

```
PORT=3000

DB_HOST=localhost       # Адрес хоста БД
DB_PORT=3306            # Порт
DB_USERNAME=mysql       # Пользователь
DB_PASSWORD=mysql       # Пароль
DB_DATABASE=example01   # База данных
DB_SYNC=0               # Включить синхронизацию entities при загрузке БД
DB_LOG=0                # Включить логирование БД
```

# Начало работы

- Клонировать репозиторий

```shell
git clone https://wgit.breez.ru/microservices/service.skeleton.git
```

- Установить зависимости

```shell
cd <project>
npm install
```

- Настроить переменные окружения `.env`:

```shell
touch .env
```

- Собрать и запустить

```shell
npm run start:prod
```

## Запуск в dev-режиме

```shell
npm run start:dev
```
