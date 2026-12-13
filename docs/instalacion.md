# Guia de Instalacion y Registro de Comprobacion

## 1. Verificacion de herramientas
    git --version
    docker --version
    docker compose version

## 2. Pasos de instalacion y arranque

### Opcion A: Con Docker Compose (entorno reproducible)
1. Clonar el repositorio:
       git clone https://github.com/malenita06/taller-u3-s9-base-tecnica.git
       cd taller-u3-s9-base-tecnica
2. Construir y levantar los contenedores:
       docker compose up --build
3. Verificar en el navegador:
   - API FastAPI: http://localhost:8000 (devuelve JSON con "estado": "ok")
   - Interfaz React: http://localhost:5173 (muestra la pantalla minima y la respuesta del backend)

### Opcion B: Ejecucion local (sin Docker)
1. Backend:
       cd backend
       python -m venv .venv
       source .venv/Scripts/activate
       pip install -r requirements.txt
       uvicorn main:app --reload --port 8000
2. Frontend (en otra terminal):
       cd frontend
       npm install
       npm run dev

## 3. Registro de comprobacion (segundo entorno limpio)
- **Fecha:** 13 de diciembre de 2026
- **Procedimiento:** Se clono el repositorio desde cero en una carpeta limpia (prueba-clonacion) y se ejecutaron los pasos documentados.
- **Resultado:**
  - El repositorio se clono correctamente con la estructura backend/, frontend/, docs/ y README.md.
  - FastAPI respondio en el puerto 8000 con codigo 200 OK.
  - React cargo en el puerto 5173 y consumio el endpoint / del backend sin errores de CORS.
