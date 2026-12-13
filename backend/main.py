from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Base Tecnica - Taller U3 S9")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {
        "estado": "ok",
        "mensaje": "Backend minimo en FastAPI funcionando correctamente",
        "autora": "Malena Coello"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}
