import mysql.connector


def get_db_connection():
    connection = mysql.connector.connect(
        host="localhost",
        port=3306,
        user="root",
        password="123_Rishabh",
        database="wastewis_ai"
    )

    return connection