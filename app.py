from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

from PIL import Image

from database import get_db_connection
from ai_model import identify_waste


app = Flask(__name__)
CORS(app)
@app.route("/test-auth")
def test_auth():

    return send_from_directory(
        app.root_path + "/..",
        "test_auth.html"
    )

# ==========================================================
# HOME
# ==========================================================

@app.route("/")
def home():
    return jsonify({
        "success": True,
        "message": "WasteWise AI Backend is running!"
    })


# ==========================================================
# DATABASE TEST
# ==========================================================

@app.route("/api/test-db")
def test_database():

    try:
        connection = get_db_connection()

        cursor = connection.cursor()
        cursor.execute("SELECT DATABASE()")

        database_name = cursor.fetchone()[0]

        cursor.close()
        connection.close()

        return jsonify({
            "success": True,
            "message": "MySQL connection successful!",
            "database": database_name
        })

    except Exception as error:

        return jsonify({
            "success": False,
            "message": "MySQL connection failed",
            "error": str(error)
        }), 500


# ==========================================================
# USER REGISTRATION
# ==========================================================

@app.route("/api/register/user", methods=["POST"])
def register_user():

    try:

        data = request.get_json()

        name = data.get("name", "").strip()
        email = data.get("email", "").strip().lower()
        phone = data.get("phone", "").strip()
        password = data.get("password", "")

        if not name or not email or not password:
            return jsonify({
                "success": False,
                "message": "Name, email and password are required."
            }), 400

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Check existing email
        cursor.execute(
            "SELECT id FROM users WHERE email = %s",
            (email,)
        )

        existing_user = cursor.fetchone()

        if existing_user:

            cursor.close()
            connection.close()

            return jsonify({
                "success": False,
                "message": "An account with this email already exists."
            }), 409

        # Hash password
        password_hash = generate_password_hash(password)

        # Insert user
        cursor.execute(
            """
            INSERT INTO users
            (name, email, phone, password_hash, role)
            VALUES (%s, %s, %s, %s, 'user')
            """,
            (name, email, phone, password_hash)
        )

        connection.commit()

        user_id = cursor.lastrowid

        cursor.close()
        connection.close()

        return jsonify({
            "success": True,
            "message": "User account created successfully!",
            "user": {
                "id": user_id,
                "name": name,
                "email": email,
                "phone": phone,
                "role": "user"
            }
        }), 201

    except Exception as error:

        return jsonify({
            "success": False,
            "message": "User registration failed.",
            "error": str(error)
        }), 500


# ==========================================================
# USER LOGIN
# ==========================================================

@app.route("/api/login/user", methods=["POST"])
def login_user():

    try:

        data = request.get_json()

        email = data.get("email", "").strip().lower()
        password = data.get("password", "")

        if not email or not password:

            return jsonify({
                "success": False,
                "message": "Email and password are required."
            }), 400

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT id, name, email, phone, password_hash, role
            FROM users
            WHERE email = %s AND role = 'user'
            """,
            (email,)
        )

        user = cursor.fetchone()

        cursor.close()
        connection.close()

        if not user:

            return jsonify({
                "success": False,
                "message": "Invalid email or password."
            }), 401

        if not check_password_hash(
            user["password_hash"],
            password
        ):

            return jsonify({
                "success": False,
                "message": "Invalid email or password."
            }), 401

        return jsonify({
            "success": True,
            "message": "User login successful!",
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"],
                "phone": user["phone"],
                "role": user["role"]
            }
        })

    except Exception as error:

        return jsonify({
            "success": False,
            "message": "User login failed.",
            "error": str(error)
        }), 500


# ==========================================================
# VENDOR REGISTRATION
# ==========================================================

@app.route("/api/register/vendor", methods=["POST"])
def register_vendor():

    connection = None

    try:

        data = request.get_json()

        business_name = data.get("businessName", "").strip()
        owner_name = data.get("ownerName", "").strip()
        email = data.get("email", "").strip().lower()
        phone = data.get("phone", "").strip()
        password = data.get("password", "")

        if (
            not business_name
            or not owner_name
            or not email
            or not password
        ):

            return jsonify({
                "success": False,
                "message": "Business name, owner name, email and password are required."
            }), 400

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Check existing email
        cursor.execute(
            "SELECT id FROM users WHERE email = %s",
            (email,)
        )

        existing_user = cursor.fetchone()

        if existing_user:

            cursor.close()
            connection.close()

            return jsonify({
                "success": False,
                "message": "An account with this email already exists."
            }), 409

        password_hash = generate_password_hash(password)

        # Create vendor user account
        cursor.execute(
            """
            INSERT INTO users
            (name, email, phone, password_hash, role)
            VALUES (%s, %s, %s, %s, 'vendor')
            """,
            (
                owner_name,
                email,
                phone,
                password_hash
            )
        )

        user_id = cursor.lastrowid

        # Create vendor profile
        cursor.execute(
            """
            INSERT INTO vendors
            (
                user_id,
                business_name,
                owner_name,
                phone,
                email,
                verified,
                status
            )
            VALUES (%s, %s, %s, %s, %s, FALSE, 'Pending Verification')
            """,
            (
                user_id,
                business_name,
                owner_name,
                phone,
                email
            )
        )

        vendor_id = cursor.lastrowid

        connection.commit()

        cursor.close()
        connection.close()

        return jsonify({
            "success": True,
            "message": "Vendor registration submitted successfully!",
            "vendor": {
                "id": vendor_id,
                "userId": user_id,
                "businessName": business_name,
                "ownerName": owner_name,
                "email": email,
                "phone": phone,
                "status": "Pending Verification",
                "role": "vendor"
            }
        }), 201

    except Exception as error:

        if connection:
            connection.rollback()

        return jsonify({
            "success": False,
            "message": "Vendor registration failed.",
            "error": str(error)
        }), 500


# ==========================================================
# VENDOR LOGIN
# ==========================================================

@app.route("/api/login/vendor", methods=["POST"])
def login_vendor():

    try:

        data = request.get_json()

        email = data.get("email", "").strip().lower()
        password = data.get("password", "")

        if not email or not password:

            return jsonify({
                "success": False,
                "message": "Email and password are required."
            }), 400

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT
                u.id AS user_id,
                u.name,
                u.email,
                u.phone,
                u.password_hash,
                u.role,
                v.id AS vendor_id,
                v.business_name,
                v.owner_name,
                v.status,
                v.verified,
                v.rating
            FROM users u
            INNER JOIN vendors v
                ON u.id = v.user_id
            WHERE u.email = %s
              AND u.role = 'vendor'
            """,
            (email,)
        )

        vendor = cursor.fetchone()

        cursor.close()
        connection.close()

        if not vendor:

            return jsonify({
                "success": False,
                "message": "Invalid vendor email or password."
            }), 401

        if not check_password_hash(
            vendor["password_hash"],
            password
        ):

            return jsonify({
                "success": False,
                "message": "Invalid vendor email or password."
            }), 401

        return jsonify({
            "success": True,
            "message": "Vendor login successful!",
            "vendor": {
                "userId": vendor["user_id"],
                "vendorId": vendor["vendor_id"],
                "businessName": vendor["business_name"],
                "ownerName": vendor["owner_name"],
                "email": vendor["email"],
                "phone": vendor["phone"],
                "status": vendor["status"],
                "verified": bool(vendor["verified"]),
                "rating": float(vendor["rating"]),
                "role": "vendor"
            }
        })

    except Exception as error:

        return jsonify({
            "success": False,
            "message": "Vendor login failed.",
            "error": str(error)
        }), 500


# ==========================================================
# GET WASTE TYPES
# ==========================================================

@app.route("/api/waste-types")
def get_waste_types():

    try:

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT id, name, category
            FROM waste_types
            ORDER BY name
            """
        )

        waste_types = cursor.fetchall()

        cursor.close()
        connection.close()

        return jsonify({
            "success": True,
            "wasteTypes": waste_types
        })

    except Exception as error:

        return jsonify({
            "success": False,
            "message": "Could not load waste types.",
            "error": str(error)
        }), 500


# ==========================================================
# START SERVER
# ==========================================================
# ==========================================================
# ADMIN LOGIN
# ==========================================================

@app.route("/api/login/admin", methods=["POST"])
def login_admin():

    try:

        data = request.get_json()

        email = data.get("email", "").strip().lower()
        password = data.get("password", "")

        if not email or not password:

            return jsonify({
                "success": False,
                "message": "Email and password are required."
            }), 400


        connection = get_db_connection()

        cursor = connection.cursor(dictionary=True)


        cursor.execute(
            """
            SELECT
                id,
                name,
                email,
                password_hash,
                role
            FROM users
            WHERE email = %s
              AND role = 'admin'
            """,
            (email,)
        )


        admin = cursor.fetchone()


        cursor.close()
        connection.close()


        if not admin:

            return jsonify({
                "success": False,
                "message": "Invalid admin email or password."
            }), 401


        if not check_password_hash(
            admin["password_hash"],
            password
        ):

            return jsonify({
                "success": False,
                "message": "Invalid admin email or password."
            }), 401


        return jsonify({

            "success": True,

            "message":
                "Admin login successful!",

            "admin": {

                "id":
                    admin["id"],

                "name":
                    admin["name"],

                "email":
                    admin["email"],

                "role":
                    admin["role"]

            }

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Admin login failed.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# ADMIN - GET ALL VENDORS
# ==========================================================

@app.route("/api/admin/vendors", methods=["GET"])
def get_admin_vendors():

    try:

        connection = get_db_connection()

        cursor = connection.cursor(dictionary=True)


        cursor.execute(
            """
            SELECT

                v.id AS vendor_id,

                v.user_id,

                v.business_name,

                v.owner_name,

                v.email,

                v.phone,

                v.address,

                v.city,

                v.verified,

                v.status,

                v.rating,

                v.created_at

            FROM vendors v

            ORDER BY v.created_at DESC
            """
        )


        vendors = cursor.fetchall()


        cursor.close()
        connection.close()


        return jsonify({

            "success": True,

            "vendors": vendors

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not load vendors.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# ADMIN - APPROVE VENDOR
# ==========================================================

@app.route(
    "/api/admin/vendors/<int:vendor_id>/approve",
    methods=["PUT"]
)
def approve_vendor(vendor_id):

    try:

        connection = get_db_connection()

        cursor = connection.cursor()


        cursor.execute(
            """
            UPDATE vendors

            SET
                verified = TRUE,
                status = 'Verified'

            WHERE id = %s
            """,
            (vendor_id,)
        )


        connection.commit()


        if cursor.rowcount == 0:

            cursor.close()
            connection.close()

            return jsonify({

                "success": False,

                "message":
                    "Vendor not found."

            }), 404


        cursor.close()
        connection.close()


        return jsonify({

            "success": True,

            "message":
                "Vendor approved successfully!"

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Vendor approval failed.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# ADMIN - REJECT VENDOR
# ==========================================================

@app.route(
    "/api/admin/vendors/<int:vendor_id>/reject",
    methods=["PUT"]
)
def reject_vendor(vendor_id):

    try:

        connection = get_db_connection()

        cursor = connection.cursor()


        cursor.execute(
            """
            UPDATE vendors

            SET
                verified = FALSE,
                status = 'Rejected'

            WHERE id = %s
            """,
            (vendor_id,)
        )


        connection.commit()


        if cursor.rowcount == 0:

            cursor.close()
            connection.close()

            return jsonify({

                "success": False,

                "message":
                    "Vendor not found."

            }), 404


        cursor.close()
        connection.close()


        return jsonify({

            "success": True,

            "message":
                "Vendor rejected."

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Vendor rejection failed.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# ADMIN DASHBOARD PAGE
# ==========================================================

@app.route("/admin")
def admin_dashboard():

    return send_from_directory(
        app.root_path + "/..",
        "admin.html"
    )
# ==========================================================
# VERIFIED VENDORS
# ==========================================================

@app.route("/api/vendors/verified", methods=["GET"])
def get_verified_vendors():

    try:

        connection = get_db_connection()

        cursor = connection.cursor(dictionary=True)


        cursor.execute(
            """
            SELECT

                v.id AS vendor_id,

                v.business_name,

                v.owner_name,

                v.phone,

                v.email,

                v.address,

                v.city,

                v.rating,

                v.status,

                v.verified

            FROM vendors v

            WHERE v.verified = TRUE
              AND v.status = 'Verified'

            ORDER BY v.rating DESC
            """
        )


        vendors =cursor.fetchall()
            


        cursor.close()
        connection.close()


        return jsonify({

            "success": True,

            "vendors":
                vendors

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not load verified vendors.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# CREATE PICKUP REQUEST
# ==========================================================

@app.route(
    "/api/pickup-requests",
    methods=["POST"]
)
def create_pickup_request():

    try:

        data = request.get_json()


        user_id =data.get("userId")
            


        vendor_id =data.get("vendorId")
            


        waste_type =data.get("wasteType", "").strip()
            


        quantity = data.get("quantity")
           


        address =data.get("address", "").strip()
            


        pickup_date =data.get("pickupDate")
            


        message = data.get("message", "").strip()
           


        if not user_id:

            return jsonify({

                "success": False,

                "message":
                    "User ID is required."

            }), 400


        if not waste_type:

            return jsonify({

                "success": False,

                "message":
                    "Waste type is required."

            }), 400


        if not address:

            return jsonify({

                "success": False,

                "message":
                    "Pickup address is required."

            }), 400


        connection = get_db_connection()
           


        cursor =connection.cursor()
            


        cursor.execute(
            """
            INSERT INTO pickup_requests
            (
                user_id,
                vendor_id,
                waste_type,
                quantity,
                address,
                pickup_date,
                message,
                status
            )
            VALUES
            (
                %s,
                %s,
                %s,
                %s,
                %s,
                %s,
                %s,
                'Pending'
            )
            """,
            (
                user_id,
                vendor_id,
                waste_type,
                quantity,
                address,
                pickup_date,
                message
            )
        )


        connection.commit()


        request_id =cursor.lastrowid
            


        cursor.close()
        connection.close()


        return jsonify({

            "success": True,

            "message":
                "Pickup request created successfully!",

            "requestId":
                request_id

        }), 201


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Pickup request failed.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# USER PICKUP REQUESTS
# ==========================================================

@app.route(
    "/api/pickup-requests/user/<int:user_id>",
    methods=["GET"]
)
def get_user_pickup_requests(user_id):

    try:

        connection = get_db_connection()

        cursor =   connection.cursor(dictionary=True)
         


        cursor.execute(
            """
            SELECT

                p.id,

                p.waste_type,

                p.quantity,

                p.address,

                p.pickup_date,

                p.message,

                p.status,

                p.created_at,

                v.business_name

            FROM pickup_requests p

            LEFT JOIN vendors v
                ON p.vendor_id = v.id

            WHERE p.user_id = %s

            ORDER BY p.created_at DESC
            """,
            (user_id,)
        )


        requests =cursor.fetchall()
            


        cursor.close()
        connection.close()


        return jsonify({

            "success": True,

            "requests":
                requests

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not load pickup requests.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# VENDOR PICKUP REQUESTS
# ==========================================================

@app.route(
    "/api/pickup-requests/vendor/<int:vendor_id>",
    methods=["GET"]
)
def get_vendor_pickup_requests(vendor_id):

    try:

        connection = get_db_connection()

        cursor = connection.cursor(dictionary=True)


        cursor.execute(
            """
            SELECT

                p.id,

                p.user_id,

                p.waste_type,

                p.quantity,

                p.address,

                p.pickup_date,

                p.message,

                p.status,

                p.created_at,

                u.name AS user_name,

                u.phone AS user_phone

            FROM pickup_requests p

            INNER JOIN users u
                ON p.user_id = u.id

            WHERE p.vendor_id = %s

            ORDER BY p.created_at DESC
            """,
            (vendor_id,)
        )


        requests = cursor.fetchall()


        cursor.close()
        connection.close()


        return jsonify({

            "success": True,

            "requests": requests

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not load vendor requests.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# UPDATE PICKUP REQUEST STATUS
# ==========================================================

@app.route(
    "/api/pickup-requests/<int:request_id>/status",
    methods=["PUT"]
)
def update_pickup_status(request_id):

    try:

        data = request.get_json()

        status = data.get("status", "").strip()


        allowed_statuses = [

            "Pending",
            "Accepted",
            "Rejected",
            "Completed",
            "Cancelled"

        ]


        if status not in allowed_statuses:

            return jsonify({

                "success": False,

                "message":
                    "Invalid status."

            }), 400


        connection = get_db_connection()

        cursor = connection.cursor()


        cursor.execute(
            """
            UPDATE pickup_requests

            SET status = %s

            WHERE id = %s
            """,
            (
                status,
                request_id
            )
        )


        connection.commit()


        if cursor.rowcount == 0:

            cursor.close()
            connection.close()

            return jsonify({

                "success": False,

                "message":
                    "Pickup request not found."

            }), 404


        cursor.close()
        connection.close()


        return jsonify({

            "success": True,

            "message":
                "Pickup request status updated.",

            "status":
                status

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not update request.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# ADMIN LOGIN PAGE
# ==========================================================

@app.route("/admin-login")
def admin_login_page():

    return send_from_directory(
        app.root_path + "/..",
        "admin_login.html"
    )
# ==========================================================
# SAVE VENDOR WASTE TYPES
# ==========================================================

@app.route(
    "/api/vendors/<int:vendor_id>/waste-types",
    methods=["POST"]
)
def save_vendor_waste_types(vendor_id):

    try:

        data = request.get_json()

        waste_type_ids = data.get(
            "wasteTypeIds",
            []
        )

        if not isinstance(
            waste_type_ids,
            list
        ):

            return jsonify({
                "success": False,
                "message":
                    "wasteTypeIds must be a list."
            }), 400


        connection = get_db_connection()

        cursor = connection.cursor()


        # Remove old selections

        cursor.execute(
            """
            DELETE FROM vendor_waste_types
            WHERE vendor_id = %s
            """,
            (vendor_id,)
        )


        # Add new selections

        for waste_type_id in waste_type_ids:

            cursor.execute(
                """
                INSERT INTO vendor_waste_types
                (
                    vendor_id,
                    waste_type_id
                )
                VALUES (%s, %s)
                """,
                (
                    vendor_id,
                    waste_type_id
                )
            )


        connection.commit()


        cursor.close()

        connection.close()


        return jsonify({

            "success": True,

            "message":
                "Vendor waste types updated."

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not update vendor waste types.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# GET VENDOR WASTE TYPES
# ==========================================================
@app.route(
    "/api/vendors/<int:vendor_id>/waste-types",
    methods=["GET"]
)
def get_vendor_waste_types(vendor_id):

    try:

        connection = get_db_connection()

        cursor = connection.cursor(
            dictionary=True
        )


        cursor.execute(
            """
            SELECT
                wt.id,
                wt.name,
                wt.category
            FROM vendor_waste_types vwt
            INNER JOIN waste_types wt
                ON vwt.waste_type_id = wt.id
            WHERE vwt.vendor_id = %s
            ORDER BY wt.name
            """,
            (vendor_id,)
        )


        waste_types =cursor.fetchall()  
        cursor.close()
              

        connection.close()


        return jsonify({

            "success": True,

            "wasteTypes":
                waste_types

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not load vendor waste types.",

            "error":
                str(error)

        }), 500
# ==========================================================
# FIND VERIFIED VENDORS FOR WASTE
# ==========================================================

@app.route(
    "/api/vendors/match/<string:waste_name>",
    methods=["GET"]
)
def match_vendors_for_waste(waste_name):

    try:

        connection = get_db_connection()

        cursor = connection.cursor(
            dictionary=True
        )


        cursor.execute(
            """
            SELECT DISTINCT

                v.id AS vendor_id,

                v.business_name,

                v.owner_name,

                v.phone,

                v.email,

                v.address,

                v.city,

                v.rating,

                v.status,

                wt.name AS waste_type

            FROM vendors v

            INNER JOIN vendor_waste_types vwt
                ON v.id = vwt.vendor_id

            INNER JOIN waste_types wt
                ON vwt.waste_type_id = wt.id

            WHERE v.verified = TRUE

              AND v.status = 'Verified'

              AND LOWER(wt.name)
                  = LOWER(%s)

            ORDER BY
                v.rating DESC
            """,
            (waste_name,)
        )


        vendors =cursor.fetchall() 
        cursor.close()
         
               

        connection.close()


        return jsonify({

            "success": True,

            "wasteType":
                waste_name,

            "vendors":
                vendors

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not find matching vendors.",

            "error":
                str(error)

        }), 500
# ==========================================================
# WASTE VALUE ESTIMATE
# ==========================================================

@app.route(
    "/api/waste-value/<string:waste_name>",
    methods=["GET"]
)
def waste_value(waste_name):

    try:

        connection = get_db_connection()

        cursor = connection.cursor(
            dictionary=True
        )


        cursor.execute(
            """
            SELECT

                wt.name,

                wp.price_per_kg

            FROM waste_types wt

            INNER JOIN waste_prices wp

                ON wt.id =
                   wp.waste_type_id

            WHERE LOWER(wt.name)
                  = LOWER(%s)

            LIMIT 1
            """,
            (waste_name,)
        )


        result = cursor.fetchone()


        cursor.close()

        connection.close()


        if not result:

            return jsonify({

                "success": False,

                "message":
                    "Price not available."

            }), 404


        return jsonify({

            "success": True,

            "wasteType":
                result["name"],

            "pricePerKg":
                float(
                    result["price_per_kg"]
                )

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not calculate waste value.",

            "error":
                str(error)

        }), 500
    # ==========================================================
# CALCULATE TOTAL WASTE VALUE
# ==========================================================

@app.route(
    "/api/waste-value/<string:waste_name>/<float:quantity>",
    methods=["GET"]
)
def calculate_waste_value(
    waste_name,
    quantity
):

    try:

        connection = get_db_connection()

        cursor = connection.cursor(
            dictionary=True
        )


        cursor.execute(
            """
            SELECT

                wt.name,

                wp.price_per_kg

            FROM waste_types wt

            INNER JOIN waste_prices wp

                ON wt.id =
                   wp.waste_type_id

            WHERE LOWER(wt.name)
                  = LOWER(%s)

            LIMIT 1
            """,
            (waste_name,)
        )


        result = cursor.fetchone()


        cursor.close()

        connection.close()


        if not result:

            return jsonify({

                "success": False,

                "message":
                    "Price not available."

            }), 404


        price =float(
                        result["price_per_kg"]
                    )
            


        total = price * quantity
           


        return jsonify({

            "success": True,

            "wasteType":
                result["name"],

            "quantityKg":
                quantity,

            "pricePerKg":
                price,

            "estimatedValue":
                round(total, 2)

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "Could not calculate value.",

            "error":
                str(error)

        }), 500  
    # ==========================================================
# AI WASTE IDENTIFICATION
# ==========================================================

@app.route(
    "/api/ai/identify-waste",
    methods=["POST"]
)
def ai_identify_waste():

    try:

        if "image" not in request.files:

            return jsonify({
                "success": False,
                "message": "No image uploaded."
            }), 400


        image_file = request.files["image"]


        if image_file.filename == "":

            return jsonify({
                "success": False,
                "message": "Please select an image."
            }), 400


        image = Image.open(
            image_file.stream
        ).convert("RGB")


        result = identify_waste(image)


        label = result["label"]

        confidence = result["confidence"]


        return jsonify({

            "success": True,

            "waste": label,

            "confidence": confidence

        })


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                "AI waste identification failed.",

            "error":
                str(error)

        }), 500         
            
if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )