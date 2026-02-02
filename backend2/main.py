from fastapi import FastAPI, Form, Request
import mysql.connector
from fastapi.middleware.cors import CORSMiddleware
import bcrypt
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig
from pydantic import EmailStr, BaseModel
import math, random

app = FastAPI()

conn = mysql.connector.connect(
    host="localhost",
    user="root",
    passwd="comp6230@",
    database="posts"
)

conf = ConnectionConfig(
    MAIL_USERNAME="as1610635@gmail.com",
    MAIL_PASSWORD="vsxn fwfv efcm azix",
    MAIL_FROM="as1610635@gmail.com",
    MAIL_PORT=587,  # Use 587 for TLS
    MAIL_SERVER="smtp.gmail.com",  # For Gmail
    MAIL_FROM_NAME="CyberSafe Elders",
    MAIL_STARTTLS=True,  # Use STARTTLS
    MAIL_SSL_TLS=False,  # Do not use SSL/TLS
    USE_CREDENTIALS=True
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

@app.get("/auth")
def root():
    return ("Hello")

def checkUser(email):
    cursor = conn.cursor(dictionary=True)
    query = "select * from users where email='" + str(email) + "'"
    cursor.execute(query)
    records = cursor.fetchall()
    cursor.close()
    return records

def generateOTP() :
 
    # Declare a digits variable  
    # which stores all digits 
    digits = "0123456789"
    OTP = ""
 
   # length of password can be changed
   # by changing value in range
    for i in range(6) :
        OTP += digits[math.floor(random.random() * 10)]
 
    return OTP

@app.get('/auth/mail')
async def send_welcome_email(email: EmailStr, name: str):
    res = {'status' : 'success', 'otp' : ''}
    email = 'arijitsingh2609@gmail.com'
    otp = generateOTP()
    message = MessageSchema(
        subject="Welcome to CyberSafe Elders!",
        recipients=[email],  # List of recipients
        body=f"""
        Hi {name},

        Welcome to CyberSafe Elders! We're thrilled to have you onboard.
        Please use this OTP to signin: {otp}

        Best regards,
        The CyberSafe Elders Team
        """,
        subtype="plain"
    )
    try:
        fm = FastMail(conf)
        await fm.send_message(message)
        res['otp'] = str(otp)
        return res
    except Exception as e:
        res['status'] = 'failure'
        return

@app.post('/auth/signup')
async def signup(req: Request):
    res = {'status': 'success', 'message' : ''}
    body = await req.json()
    password = body['password']
    password = bytes(password, encoding='utf-8')
    hashed = bcrypt.hashpw(password, bcrypt.gensalt())
    body['password'] = hashed.decode('utf-8')
    cursor = conn.cursor(dictionary=True)
    try:
        records = checkUser(body['email']) 
        if(len(records) > 0):
            res['status'] = 'failure'
            res['message'] = f'User with {body['email']} already exists'
            return res
        query = "insert into users (name, email, password) values (%s, %s, %s)"
        values = (body['name'], body['email'], body['password'])
        cursor.execute(query, values)
        conn.commit()
        cursor.close()
        return res
    except:
        res['status'] = 'failure'
        cursor.close()
        return res
        

@app.get("/auth/users")
def getUsers():
    cursor = conn.cursor(dictionary=True)
    cursor.execute('select * from users')
    records = cursor.fetchall()
    return records

@app.post("/auth/login")
async def login(req: Request):
    res = {'status': 'success', 'message' : ''}
    body = await req.json()
    email = body['email']
    password = body['password']
    records = checkUser(email)
    if(len(records) > 0):
        password = bytes(password, encoding='utf-8')
        hashed = records[0]['password']
        hashed = hashed.encode('utf-8')
        if bcrypt.hashpw(password, hashed) == hashed:
            res['status'] = 'success'
            return res
        else:
            res['message'] = 'Incorrect email id or password'
            res['status'] = 'failure'
            return res
    else:
        res['status'] = 'failure'
        res['message'] = 'User does not exists with this email id'
        return res
    