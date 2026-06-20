from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.employee import Employee

from app.schemas.employee import EmployeeCreate
from app.schemas.employee import EmployeeResponse
from app.schemas.employee import EmployeeUpdate
from fastapi import HTTPException

router = APIRouter()

@router.post(
    "/employees",
    response_model=EmployeeResponse
)
def create_employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db)
):
    db_employee = Employee(
        name=employee.name,
        email=employee.email
    )

    db.add(db_employee)

    db.commit()

    db.refresh(db_employee)

    return db_employee


@router.get(
    "/employees",
    response_model=list[EmployeeResponse]
)
def get_employees(
    db: Session = Depends(get_db)
):
    employees = db.query(Employee).all()

    return employees


@router.put(
    "/employees/{employee_id}",
    response_model=EmployeeResponse
)
def update_employee(
    employee_id: int,
    employee: EmployeeUpdate,
    db: Session = Depends(get_db)
):
    db_employee = (
        db.query(Employee)
        .filter(
            Employee.id == employee_id
        )
        .first()
    )

    if not db_employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    db_employee.name = employee.name
    db_employee.email = employee.email

    db.commit()
    db.refresh(db_employee)

    return db_employee


@router.delete("/employees/{employee_id}")
def delete_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):
    db_employee = (
        db.query(Employee)
        .filter(Employee.id == employee_id)
        .first()
    )

    if not db_employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    db.delete(db_employee)

    db.commit()

    return {
        "message": "Employee deleted successfully"
    }