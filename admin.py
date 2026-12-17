from werkzeug.security import generate_password_hash
from database import get_db_connection


name = "WasteWise Admin"
email = "admin@wastewise.ai"
password = "Admin@12345"


password_hash = generate_password_hash(password)


connection = get_db_connection()
cursor = connection.cursor()


cursor.execute(
    """
    SELECT id
    FROM users
    WHERE email = %s
    """,
    (email,)
)


existing = cursor.fetchone()


if existing:

    print("Admin account already exists.")

else:

    cursor.execute(
        """
        INSERT INTO users
        (
            name,
            email,
            phone,
            password_hash,
            role
        )
        VALUES (%s, %s, %s, %s, 'admin')
        """,
        (
            name,
            email,
            "",
            password_hash
        )
    )

    connection.commit()

    print("Admin account created successfully!")


cursor.close()
connection.close()