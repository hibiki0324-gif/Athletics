from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app.database import SessionLocal
from models.user import User
from schemas.user import UserLogin, AuthUserResponse
from services.auth import (
    ACCESS_TOKEN_COOKIE_NAME,
    ACCESS_TOKEN_EXPIRE_MINUTES,
    COOKIE_SECURE,
    CSRF_TOKEN_COOKIE_NAME,
    create_access_token,
    generate_csrf_token,
    get_current_user,
    verify_password,
)


router = APIRouter(
    prefix="/auth",
    tags=["auth"],
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@router.post("/login", response_model=AuthUserResponse)
def login(
    login_data: UserLogin,
    response: Response,
    db: Session = Depends(get_db),
):
    user = (
        db.query(User)
        .filter(User.login_id == login_data.login_id)
        .first()
    )

    if not user or not verify_password(login_data.password, user.password_hash):
        raise HTTPException(
            status_code=401,
            detail="ログインIDまたはパスワードが間違っています",
        )

    if not user.is_active:
        raise HTTPException(
            status_code=403,
            detail="このアカウントは無効化されています",
        )

    user.last_login_at = datetime.now(timezone.utc)
    db.commit()

    access_token = create_access_token(
        data={"sub": user.login_id, "is_admin": user.is_admin}
    )
    csrf_token = generate_csrf_token()
    max_age = ACCESS_TOKEN_EXPIRE_MINUTES * 60

    response.set_cookie(
        key=ACCESS_TOKEN_COOKIE_NAME,
        value=access_token,
        max_age=max_age,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite="lax",
    )
    response.set_cookie(
        key=CSRF_TOKEN_COOKIE_NAME,
        value=csrf_token,
        max_age=max_age,
        httponly=False,
        secure=COOKIE_SECURE,
        samesite="lax",
    )

    return AuthUserResponse(login_id=user.login_id, is_admin=user.is_admin)


@router.post("/logout")
def logout(response: Response):
    response.delete_cookie(ACCESS_TOKEN_COOKIE_NAME)
    response.delete_cookie(CSRF_TOKEN_COOKIE_NAME)

    return {"message": "ログアウトしました"}


@router.get("/me", response_model=AuthUserResponse)
def get_me(current_user: dict = Depends(get_current_user)):
    return AuthUserResponse(
        login_id=current_user["sub"],
        is_admin=current_user["is_admin"],
    )
