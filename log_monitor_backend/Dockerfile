FROM python:3.13-alpine AS builder

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

RUN apk add --no-cache make
COPY --from=ghcr.io/astral-sh/uv:0.9.16 /uv /uvx /bin/
WORKDIR /app

COPY pyproject.toml uv.lock ./

COPY ./src/log_monitor_backend/__init__.py ./src/log_monitor_backend/
COPY README.md .

RUN uv sync




COPY src/ ./src/
COPY Makefile ./
EXPOSE 8888

CMD [ "make", "dev"]

