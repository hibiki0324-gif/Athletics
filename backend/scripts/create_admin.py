"""対話形式で管理者ユーザーを作成するスクリプト。

使い方(本番コンテナ内):
    docker compose -f docker-compose.prod.yml exec backend python scripts/create_admin.py
"""

import getpass
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import main  # noqa: F401  全Modelを読み込み、User→Player などのリレーションを解決するため
from app.database import SessionLocal
from models.user import User
from services.auth import hash_password


def main() -> None:
    login_id = input("ログインID: ").strip()
    if not login_id:
        print("ログインIDは必須です", file=sys.stderr)
        sys.exit(1)

    password = getpass.getpass("パスワード: ")
    password_confirm = getpass.getpass("パスワード(確認): ")
    if password != password_confirm:
        print("パスワードが一致しません", file=sys.stderr)
        sys.exit(1)
    if len(password) < 8:
        print("パスワードは8文字以上にしてください", file=sys.stderr)
        sys.exit(1)

    db = SessionLocal()
    try:
        existing = db.query(User).filter(User.login_id == login_id).first()
        if existing:
            print(f"ログインID '{login_id}' は既に使用されています", file=sys.stderr)
            sys.exit(1)

        user = User(
            login_id=login_id,
            password_hash=hash_password(password),
            is_admin=True,
            is_active=True,
        )
        db.add(user)
        db.commit()
        print(f"管理者ユーザー '{login_id}' を作成しました")
    finally:
        db.close()


if __name__ == "__main__":
    main()
