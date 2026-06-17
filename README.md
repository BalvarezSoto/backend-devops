# Backend DevOps - API de Testeo

Este repositorio contiene un backend simple construido con **Node.js y Express**, diseñado para interactuar con el Frontend en una infraestructura simplificada de un único contenedor.

---

## 🛠️ Tecnologías Principales
- **Framework**: Node.js / Express
- **Pruebas**: Jest + Supertest (con reporte de cobertura de código)
- **Contenedores**: Docker (Entorno unificado)

---

## 🚀 Cómo Levantar el Proyecto

Ambos repositorios (frontend y backend) se comunican utilizando la red de Docker `app-network`.

### Levantar el Contenedor
Para levantar y mantener corriendo el backend en segundo plano, ejecuta:
```bash
docker compose up -d --build
```

- **Verificar que está corriendo**:
  ```bash
  docker ps
  ```
- **Ver logs en tiempo real**:
  ```bash
  docker compose logs -f
  ```
- **Detener el contenedor**:
  ```bash
  docker compose down
  ```

Una vez levantado, la API estará disponible localmente en `http://localhost:5000`. Si el contenedor del frontend se encuentra en la misma red `app-network`, este backend es accesible mediante el host interno: `http://backend:5000`.

---

## 📊 Pruebas Unitarias
Si deseas correr los tests locales, ejecuta:
```bash
npm install
npm run test
```
