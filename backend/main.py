
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Todo API", version="1.0.0")

# CORS so the Vite dev server can talk to FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For dev; tighten in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Todo(BaseModel):
    id: int
    task: str

class TodoCreate(BaseModel):
    task: str

# In-memory store
todos: list[Todo] = []
_id_counter = 1

@app.get("/todos", response_model=list[Todo])
def get_todos():
    return todos

@app.post("/todos", response_model=Todo, status_code=201)
def add_todo(payload: TodoCreate):
    global _id_counter
    task = payload.task.strip()
    if not task:
        raise HTTPException(status_code=400, detail="Task cannot be empty")
    todo = Todo(id=_id_counter, task=task)
    todos.append(todo)
    _id_counter += 1
    return todo

@app.delete("/todos/{todo_id}", status_code=204)
def delete_todo(todo_id: int):
    idx = next((i for i, t in enumerate(todos) if t.id == todo_id), None)
    if idx is None:
        raise HTTPException(status_code=404, detail="Todo not found")
    todos.pop(idx)
    return
