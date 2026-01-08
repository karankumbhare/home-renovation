import sys
sys.path.append('/app/backend')

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path('/app/backend')
load_dotenv(ROOT_DIR / '.env')

async def seed_database():
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    await db.hero_banners.delete_many({})
    await db.services.delete_many({})
    await db.testimonials.delete_many({})
    await db.counters.delete_many({})
    
    hero_data = {
        'id': 'hero-1',
        'title': 'RENOVATE / ELEVATE',
        'subtitle': 'Transform your space with expert craftsmanship and innovative design solutions that bring your vision to life',
        'cta_text': 'Start Your Project',
        'cta_link': '/contact',
        'background_image': 'https://images.unsplash.com/photo-1758548157747-285c7012db5b?crop=entropy&cs=srgb&fm=jpg&q=85',
        'active': True
    }
    await db.hero_banners.insert_one(hero_data)
    
    services_data = [
        {
            'id': 'service-1',
            'number': '01',
            'title': 'Planning & Design',
            'description': 'Expert architectural planning and interior design services. We help visualize your dream space with detailed blueprints and 3D renderings before construction begins.',
            'image': 'https://images.unsplash.com/photo-1577561776790-1a20c419b1a2?crop=entropy&cs=srgb&fm=jpg&q=85',
            'icon': 'Compass'
        },
        {
            'id': 'service-2',
            'number': '02',
            'title': 'Kitchen Remodeling',
            'description': 'Complete kitchen transformation services from layout redesign to custom cabinetry. Modern, functional kitchens that become the heart of your home.',
            'image': 'https://images.unsplash.com/photo-1764526612515-6b4ab2868a6e?crop=entropy&cs=srgb&fm=jpg&q=85',
            'icon': 'Home'
        },
        {
            'id': 'service-3',
            'number': '03',
            'title': 'Interior Painting',
            'description': 'Professional interior and exterior painting services with premium materials. Color consultation and flawless execution for a stunning finish.',
            'image': 'https://images.unsplash.com/photo-1731044492717-aefeb9150af6?crop=entropy&cs=srgb&fm=jpg&q=85',
            'icon': 'Paintbrush'
        },
        {
            'id': 'service-4',
            'number': '04',
            'title': 'Bathroom Renovation',
            'description': 'Luxury bathroom remodels with modern fixtures, spa-like features, and efficient space utilization. Transform your daily routine into a relaxing experience.',
            'image': 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?crop=entropy&cs=srgb&fm=jpg&q=85',
            'icon': 'Droplet'
        },
        {
            'id': 'service-5',
            'number': '05',
            'title': 'Flooring Installation',
            'description': 'Expert installation of hardwood, tile, laminate, and luxury vinyl flooring. Durable, beautiful floors that enhance any room in your home.',
            'image': 'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?crop=entropy&cs=srgb&fm=jpg&q=85',
            'icon': 'Grid'
        },
        {
            'id': 'service-6',
            'number': '06',
            'title': 'Home Extensions',
            'description': 'Expand your living space with professional home additions and extensions. Seamlessly integrate new rooms with existing architecture.',
            'image': 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?crop=entropy&cs=srgb&fm=jpg&q=85',
            'icon': 'Maximize'
        }
    ]
    await db.services.insert_many(services_data)
    
    testimonials_data = [
        {
            'id': 'testimonial-1',
            'client_name': 'Sarah Johnson',
            'review': 'The team transformed our outdated kitchen into a modern masterpiece. Their attention to detail and professionalism exceeded our expectations. Highly recommend!',
            'rating': 5,
            'image': 'https://images.pexels.com/photos/7415122/pexels-photo-7415122.jpeg',
            'project_type': 'Kitchen Remodel'
        },
        {
            'id': 'testimonial-2',
            'client_name': 'Michael Chen',
            'review': 'From design to completion, the entire process was smooth and stress-free. Our home extension looks amazing and added so much value to our property.',
            'rating': 5,
            'image': 'https://images.pexels.com/photos/7464464/pexels-photo-7464464.jpeg',
            'project_type': 'Home Extension'
        },
        {
            'id': 'testimonial-3',
            'client_name': 'Emily Rodriguez',
            'review': 'Outstanding craftsmanship on our bathroom renovation. They turned a cramped space into a luxurious spa-like retreat. Worth every penny!',
            'rating': 5,
            'image': 'https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg',
            'project_type': 'Bathroom Renovation'
        }
    ]
    await db.testimonials.insert_many(testimonials_data)
    
    counters_data = [
        {'id': 'counter-1', 'label': 'Years Experience', 'value': '15+'},
        {'id': 'counter-2', 'label': 'Projects Completed', 'value': '500+'},
        {'id': 'counter-3', 'label': 'Happy Clients', 'value': '450+'},
        {'id': 'counter-4', 'label': 'Awards Won', 'value': '25+'}
    ]
    await db.counters.insert_many(counters_data)
    
    print('Database seeded successfully!')
    client.close()

if __name__ == '__main__':
    asyncio.run(seed_database())
