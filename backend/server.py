from fastapi import FastAPI, APIRouter, Depends, HTTPException, status, UploadFile, File
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
from passlib.context import CryptContext
from jose import JWTError, jwt
import shutil
from enum import Enum

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 1440

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

class AdminCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

class AdminLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class HeroBanner(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    subtitle: str
    cta_text: str
    cta_link: str
    background_image: str
    active: bool = True

class HeroBannerCreate(BaseModel):
    title: str
    subtitle: str
    cta_text: str
    cta_link: str
    background_image: str
    active: bool = True

class Service(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    number: str
    title: str
    description: str
    image: str
    icon: Optional[str] = None

class ServiceCreate(BaseModel):
    number: str
    title: str
    description: str
    image: str
    icon: Optional[str] = None

class Testimonial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    review: str
    rating: int
    image: str
    project_type: Optional[str] = None

class TestimonialCreate(BaseModel):
    client_name: str
    review: str
    rating: int
    image: str
    project_type: Optional[str] = None

class Counter(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    label: str
    value: str
    icon: Optional[str] = None

class CounterCreate(BaseModel):
    label: str
    value: str
    icon: Optional[str] = None

class ContactInfo(BaseModel):
    model_config = ConfigDict(extra="ignore")
    phone: str
    email: EmailStr
    address: str
    map_latitude: float
    map_longitude: float
    facebook: Optional[str] = None
    twitter: Optional[str] = None
    instagram: Optional[str] = None
    linkedin: Optional[str] = None

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    read: bool = False

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str

class PageContent(BaseModel):
    model_config = ConfigDict(extra="ignore")
    page_name: str
    content: Dict[str, Any]
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class PageContentUpdate(BaseModel):
    content: Dict[str, Any]

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_admin(credentials: HTTPAuthorizationCredentials = Depends(security)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    admin = await db.admins.find_one({"email": email}, {"_id": 0})
    if admin is None:
        raise credentials_exception
    return admin

@api_router.post("/auth/register", response_model=Token)
async def register_admin(admin: AdminCreate):
    existing = await db.admins.find_one({"email": admin.email}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(admin.password)
    admin_doc = {
        "id": str(uuid.uuid4()),
        "username": admin.username,
        "email": admin.email,
        "hashed_password": hashed_password,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.admins.insert_one(admin_doc)
    
    access_token = create_access_token(data={"sub": admin.email})
    return {"access_token": access_token, "token_type": "bearer"}

@api_router.post("/auth/login", response_model=Token)
async def login_admin(credentials: AdminLogin):
    admin = await db.admins.find_one({"email": credentials.email}, {"_id": 0})
    if not admin or not verify_password(credentials.password, admin["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    access_token = create_access_token(data={"sub": credentials.email})
    return {"access_token": access_token, "token_type": "bearer"}

@api_router.get("/auth/verify")
async def verify_token(admin = Depends(get_current_admin)):
    return {"email": admin["email"], "username": admin["username"]}

@api_router.get("/hero", response_model=List[HeroBanner])
async def get_hero_banners():
    banners = await db.hero_banners.find({}, {"_id": 0}).to_list(100)
    return banners

@api_router.post("/hero", response_model=HeroBanner)
async def create_hero_banner(banner: HeroBannerCreate, admin = Depends(get_current_admin)):
    banner_obj = HeroBanner(**banner.model_dump())
    await db.hero_banners.insert_one(banner_obj.model_dump())
    return banner_obj

@api_router.put("/hero/{banner_id}", response_model=HeroBanner)
async def update_hero_banner(banner_id: str, banner: HeroBannerCreate, admin = Depends(get_current_admin)):
    banner_obj = HeroBanner(id=banner_id, **banner.model_dump())
    result = await db.hero_banners.replace_one({"id": banner_id}, banner_obj.model_dump())
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Banner not found")
    return banner_obj

@api_router.delete("/hero/{banner_id}")
async def delete_hero_banner(banner_id: str, admin = Depends(get_current_admin)):
    result = await db.hero_banners.delete_one({"id": banner_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Banner not found")
    return {"message": "Banner deleted"}

@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = await db.services.find({}, {"_id": 0}).to_list(100)
    return services

@api_router.post("/services", response_model=Service)
async def create_service(service: ServiceCreate, admin = Depends(get_current_admin)):
    service_obj = Service(**service.model_dump())
    await db.services.insert_one(service_obj.model_dump())
    return service_obj

@api_router.put("/services/{service_id}", response_model=Service)
async def update_service(service_id: str, service: ServiceCreate, admin = Depends(get_current_admin)):
    service_obj = Service(id=service_id, **service.model_dump())
    result = await db.services.replace_one({"id": service_id}, service_obj.model_dump())
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Service not found")
    return service_obj

@api_router.delete("/services/{service_id}")
async def delete_service(service_id: str, admin = Depends(get_current_admin)):
    result = await db.services.delete_one({"id": service_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted"}

@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    testimonials = await db.testimonials.find({}, {"_id": 0}).to_list(100)
    return testimonials

@api_router.post("/testimonials", response_model=Testimonial)
async def create_testimonial(testimonial: TestimonialCreate, admin = Depends(get_current_admin)):
    testimonial_obj = Testimonial(**testimonial.model_dump())
    await db.testimonials.insert_one(testimonial_obj.model_dump())
    return testimonial_obj

@api_router.put("/testimonials/{testimonial_id}", response_model=Testimonial)
async def update_testimonial(testimonial_id: str, testimonial: TestimonialCreate, admin = Depends(get_current_admin)):
    testimonial_obj = Testimonial(id=testimonial_id, **testimonial.model_dump())
    result = await db.testimonials.replace_one({"id": testimonial_id}, testimonial_obj.model_dump())
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return testimonial_obj

@api_router.delete("/testimonials/{testimonial_id}")
async def delete_testimonial(testimonial_id: str, admin = Depends(get_current_admin)):
    result = await db.testimonials.delete_one({"id": testimonial_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return {"message": "Testimonial deleted"}

@api_router.get("/counters", response_model=List[Counter])
async def get_counters():
    counters = await db.counters.find({}, {"_id": 0}).to_list(100)
    return counters

@api_router.post("/counters", response_model=Counter)
async def create_counter(counter: CounterCreate, admin = Depends(get_current_admin)):
    counter_obj = Counter(**counter.model_dump())
    await db.counters.insert_one(counter_obj.model_dump())
    return counter_obj

@api_router.put("/counters/{counter_id}", response_model=Counter)
async def update_counter(counter_id: str, counter: CounterCreate, admin = Depends(get_current_admin)):
    counter_obj = Counter(id=counter_id, **counter.model_dump())
    result = await db.counters.replace_one({"id": counter_id}, counter_obj.model_dump())
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Counter not found")
    return counter_obj

@api_router.delete("/counters/{counter_id}")
async def delete_counter(counter_id: str, admin = Depends(get_current_admin)):
    result = await db.counters.delete_one({"id": counter_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Counter not found")
    return {"message": "Counter deleted"}

@api_router.get("/contact-info", response_model=ContactInfo)
async def get_contact_info():
    info = await db.contact_info.find_one({}, {"_id": 0})
    if not info:
        return ContactInfo(
            phone="(555) 123-4567",
            email="info@renovate.com",
            address="123 Main St, City, State 12345",
            map_latitude=40.7128,
            map_longitude=-74.0060
        )
    return info

@api_router.put("/contact-info", response_model=ContactInfo)
async def update_contact_info(info: ContactInfo, admin = Depends(get_current_admin)):
    await db.contact_info.delete_many({})
    await db.contact_info.insert_one(info.model_dump())
    return info

@api_router.get("/contact-messages", response_model=List[ContactMessage])
async def get_contact_messages(admin = Depends(get_current_admin)):
    messages = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    for msg in messages:
        if isinstance(msg['created_at'], str):
            msg['created_at'] = datetime.fromisoformat(msg['created_at'])
    return messages

@api_router.post("/contact-messages", response_model=ContactMessage)
async def create_contact_message(message: ContactMessageCreate):
    message_obj = ContactMessage(**message.model_dump())
    doc = message_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    return message_obj

@api_router.put("/contact-messages/{message_id}/read")
async def mark_message_read(message_id: str, admin = Depends(get_current_admin)):
    result = await db.contact_messages.update_one(
        {"id": message_id},
        {"$set": {"read": True}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Message not found")
    return {"message": "Message marked as read"}

@api_router.get("/pages/{page_name}", response_model=PageContent)
async def get_page_content(page_name: str):
    page = await db.pages.find_one({"page_name": page_name}, {"_id": 0})
    if not page:
        return PageContent(page_name=page_name, content={})
    if isinstance(page.get('updated_at'), str):
        page['updated_at'] = datetime.fromisoformat(page['updated_at'])
    return page

@api_router.put("/pages/{page_name}", response_model=PageContent)
async def update_page_content(page_name: str, update: PageContentUpdate, admin = Depends(get_current_admin)):
    page_obj = PageContent(page_name=page_name, content=update.content)
    doc = page_obj.model_dump()
    doc['updated_at'] = doc['updated_at'].isoformat()
    
    await db.pages.replace_one(
        {"page_name": page_name},
        doc,
        upsert=True
    )
    return page_obj

@api_router.post("/upload")
async def upload_image(file: UploadFile = File(...), admin = Depends(get_current_admin)):
    if not file.content_type.startswith('image/'):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    file_ext = file.filename.split('.')[-1]
    file_name = f"{uuid.uuid4()}.{file_ext}"
    file_path = UPLOAD_DIR / file_name
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    return {"url": f"/uploads/{file_name}", "filename": file_name}

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
