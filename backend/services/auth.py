import os
import secrets
from datetime import datetime, timedelta, timezone

import jwt
from fastapi import Depends, HTTPException, Request
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SECRET_KEY = os.getenv("JWT_SECRET_KEY", "dev-secret-change-me")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24

ACCESS_TOKEN_COOKIE_NAME = "access_token"
CSRF_TOKEN_COOKIE_NAME = "csrf_token"
CSRF_HEADER_NAME = "X-CSRF-Token"

#本番(HTTPS)ではCOOKIE_SECURE=trueにする。ローカル(HTTP)ではfalseのまま
COOKIE_SECURE = os.getenv("COOKIE_SECURE", "false").lower() == "true"

#新規登録時のパスワードハッシュ化関数
def hash_password(plain_password: str) -> str:
    return pwd_context.hash(plain_password)

#ログインフォームの入力値とDBのハッシュ化されたpassを検証する関数
def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


#ログイン成功時に発行するJWTアクセストークンを作成する関数
def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})

    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


#CSRF対策用のランダムな文字列を生成する関数
def generate_csrf_token() -> str:
    return secrets.token_urlsafe(32)


#クッキーに入っているアクセストークンを検証し、中身を返す関数
def get_current_user(request: Request) -> dict:
    token = request.cookies.get(ACCESS_TOKEN_COOKIE_NAME)

    if not token:
        raise HTTPException(
            status_code=401,
            detail="認証情報がありません",
        )

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.PyJWTError:
        raise HTTPException(
            status_code=401,
            detail="認証情報が無効です",
        )

    return payload


#クッキーのCSRFトークンとヘッダーのCSRFトークンが一致するか検証する関数
def verify_csrf_token(request: Request) -> None:
    cookie_token = request.cookies.get(CSRF_TOKEN_COOKIE_NAME)
    header_token = request.headers.get(CSRF_HEADER_NAME)

    if not cookie_token or not header_token or cookie_token != header_token:
        raise HTTPException(
            status_code=403,
            detail="CSRFトークンが無効です",
        )


#get_current_userの結果を見て、管理者でなければ403を返す関数（CSRF検証も合わせて行う）
def get_current_admin_user(
    current_user: dict = Depends(get_current_user),
    _: None = Depends(verify_csrf_token),
) -> dict:
    if not current_user.get("is_admin"):
        raise HTTPException(
            status_code=403,
            detail="管理者権限が必要です",
        )

    return current_user
