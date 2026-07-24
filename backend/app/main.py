from fastapi import FastAPI

from app.database import Base
from app.database import engine

from app.models.employee import Employee

from app.routers.employee import router as employee_router
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost",
        "*" # Included for easy testing, but should be restricted in production
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



app.include_router(employee_router)

@app.get("/")
def root():
    return {"message": "FastAPI Running"}