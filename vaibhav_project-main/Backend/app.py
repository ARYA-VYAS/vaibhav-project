from flask import Flask, jsonify, request
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app)

# Sample data for hotels - Indian Hotels
hotels_data = [
    {
        'id': '1',
        'name': 'Taj Lake Palace',
        'rating': 4.9,
        'reviews': 8320,
        'location': 'Udaipur, Rajasthan',
        'price': '₹28,000',
        'pricePerNight': 28000,
        'description': 'Floating majestically on Lake Pichola, this iconic marble palace hotel offers breathtaking views, royal suites, and legendary Taj hospitality.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Boat Transfer'],
        'images': [
            'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
        ],
    },
    {
        'id': '2',
        'name': 'The Oberoi, Mumbai',
        'rating': 4.8,
        'reviews': 6450,
        'location': 'Marine Drive, Mumbai',
        'price': '₹22,000',
        'pricePerNight': 22000,
        'description': 'Overlooking the Arabian Sea and the iconic Marine Drive, The Oberoi Mumbai combines contemporary luxury with impeccable service.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking'],
        'images': [
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
            'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
        ],
    },
    {
        'id': '3',
        'name': 'ITC Grand Chola',
        'rating': 4.9,
        'reviews': 5280,
        'location': 'Guindy, Chennai',
        'price': '₹18,500',
        'pricePerNight': 18500,
        'description': 'Inspired by the Chola dynasty, this grand luxury hotel features palatial architecture and award-winning restaurants.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Business Center'],
        'images': [
            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
            'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
        ],
    },
    {
        'id': '4',
        'name': 'Taj Mahal Palace',
        'rating': 4.9,
        'reviews': 12400,
        'location': 'Colaba, Mumbai',
        'price': '₹25,000',
        'pricePerNight': 25000,
        'description': 'Iconic heritage hotel overlooking the Gateway of India and Arabian Sea with over 100 years of legendary hospitality.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking', 'Heritage Tour'],
        'images': [
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
            'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
        ],
    },
    {
        'id': '5',
        'name': 'Radisson Blu Resort, Goa',
        'rating': 4.5,
        'reviews': 2890,
        'location': 'Cavelossim, South Goa',
        'price': '₹9,800',
        'pricePerNight': 9800,
        'description': 'Beautiful beachfront resort along the Cavelossim coastline with direct beach access and tropical gardens.',
        'amenities': ['Free WiFi', 'Pool', 'Beach Access', 'Restaurant', 'Bar', 'Water Sports'],
        'images': [
            'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
            'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800',
        ],
    },
    {
        'id': '6',
        'name': 'The Leela Palace',
        'rating': 4.9,
        'reviews': 7150,
        'location': 'Chanakyapuri, New Delhi',
        'price': '₹32,000',
        'pricePerNight': 32000,
        'description': 'Set amidst lush gardens in the diplomatic enclave, The Leela Palace epitomizes grandeur with Lutyens-inspired architecture.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Rooftop Lounge'],
        'images': [
            'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
            'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
        ],
    },
    {
        'id': '7',
        'name': 'ITC Rajputana',
        'rating': 4.6,
        'reviews': 4200,
        'location': 'Jaipur, Rajasthan',
        'price': '₹8,500',
        'pricePerNight': 8500,
        'description': 'A heritage luxury hotel in the Pink City combining Rajasthani architecture with ITC\'s signature Responsible Luxury.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Heritage'],
        'images': [
            'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800',
            'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800',
        ],
    },
    {
        'id': '8',
        'name': 'Kumarakom Lake Resort',
        'rating': 4.8,
        'reviews': 4890,
        'location': 'Kumarakom, Kerala',
        'price': '₹19,000',
        'pricePerNight': 19000,
        'description': 'Heritage luxury resort on Vembanad Lake with traditional Kerala architecture, Ayurvedic spa, and infinity pool.',
        'amenities': ['Lake View', 'Ayurveda Spa', 'Pool', 'Houseboat', 'Restaurant', 'Yoga'],
        'images': [
            'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
            'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800',
        ],
    },
    {
        'id': '9',
        'name': 'The Oberoi Cecil',
        'rating': 4.8,
        'reviews': 1870,
        'location': 'Shimla, Himachal Pradesh',
        'price': '₹15,000',
        'pricePerNight': 15000,
        'description': 'Colonial heritage hotel set among the cedar forests of Shimla offering spectacular Himalayan mountain views.',
        'amenities': ['Mountain View', 'Spa', 'Restaurant', 'Bar', 'Library', 'Heritage'],
        'images': [
            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        ],
    },
    {
        'id': '10',
        'name': 'Evolve Back Coorg',
        'rating': 4.8,
        'reviews': 5670,
        'location': 'Coorg, Karnataka',
        'price': '₹27,000',
        'pricePerNight': 27000,
        'description': 'Nestled among coffee and spice plantations, this luxury resort features private pool villas and authentic Kodava cuisine.',
        'amenities': ['Private Pool', 'Spa', 'Plantation Walk', 'Restaurant', 'Nature Trails', 'Cycling'],
        'images': [
            'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        ],
    },
    {
        'id': '11',
        'name': 'Treebo Tryst Royal Kourt',
        'rating': 4.2,
        'reviews': 1250,
        'location': 'Mahipalpur, New Delhi',
        'price': '₹4,200',
        'pricePerNight': 4200,
        'description': 'Budget-friendly hotel near Delhi airport with clean rooms, complimentary breakfast, and reliable service.',
        'amenities': ['Free WiFi', 'Breakfast', 'AC', 'Parking', 'Airport Transfer'],
        'images': [
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
        ],
    },
    {
        'id': '12',
        'name': 'Vivanta by Taj, Bengaluru',
        'rating': 4.4,
        'reviews': 3120,
        'location': 'MG Road, Bengaluru',
        'price': '₹7,200',
        'pricePerNight': 7200,
        'description': 'Contemporary luxury hotel on MG Road with rooftop dining and easy access to Bengaluru\'s tech hub and nightlife.',
        'amenities': ['Free WiFi', 'Restaurant', 'Bar', 'Room Service', 'Gym', 'Parking'],
        'images': [
            'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
            'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800',
        ],
    },
    {
        'id': '13',
        'name': 'Sayaji Hotel Vadodara',
        'rating': 4.5,
        'reviews': 4200,
        'location': 'Karelibaug, Vadodara, Gujarat',
        'price': '₹5,500',
        'pricePerNight': 5500,
        'description': 'The iconic Sayaji Hotel in Vadodara offers world-class amenities, multiple dining options, a massive pool area, and is known for its legendary hospitality in Gujarat.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking', 'Banquet Hall'],
        'images': [
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
        ],
    },
    {
        'id': '14',
        'name': 'Grand Mercure Vadodara Surya Palace',
        'rating': 4.3,
        'reviews': 2850,
        'location': 'Sayajigunj, Vadodara, Gujarat',
        'price': '₹6,800',
        'pricePerNight': 6800,
        'description': 'A premium Accor property in the heart of Vadodara, Grand Mercure Surya Palace offers elegant rooms, fine dining, and proximity to Laxmi Vilas Palace.',
        'amenities': ['Free WiFi', 'Pool', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking', 'Business Center'],
        'images': [
            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
            'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
        ],
    },
    {
        'id': '15',
        'name': 'Express Inn Vadodara',
        'rating': 4.1,
        'reviews': 1960,
        'location': 'Alkapuri, Vadodara, Gujarat',
        'price': '₹3,800',
        'pricePerNight': 3800,
        'description': 'A well-appointed business hotel in Alkapuri with modern rooms, multi-cuisine restaurant, and easy access to Vadodara railway station and EME Temple.',
        'amenities': ['Free WiFi', 'Restaurant', 'Room Service', 'Gym', 'Parking', 'Business Center'],
        'images': [
            'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
            'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800',
        ],
    },
    {
        'id': '16',
        'name': 'Welcomhotel by ITC Vadodara',
        'rating': 4.6,
        'reviews': 3100,
        'location': 'RC Dutt Road, Vadodara, Gujarat',
        'price': '₹8,200',
        'pricePerNight': 8200,
        'description': 'Premium ITC property on the elegant RC Dutt Road offering luxury rooms, Kebabs & Kurries restaurant, and proximity to Sayaji Baug and Baroda Museum.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking'],
        'images': [
            'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
            'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
        ],
    },
    {
        'id': '17',
        'name': 'Hotel & Convention Centre Alkapuri',
        'rating': 4.0,
        'reviews': 1450,
        'location': 'Alkapuri, Vadodara, Gujarat',
        'price': '₹3,200',
        'pricePerNight': 3200,
        'description': 'Affordable hotel near Vadodara Junction with clean rooms, banquet halls, and easy access to Laxmi Vilas Palace and Sayaji Garden.',
        'amenities': ['Free WiFi', 'Restaurant', 'Parking', 'AC', 'Banquet Hall', 'Room Service'],
        'images': [
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
        ],
    },
    {
        'id': '18',
        'name': 'Hyatt Regency Ahmedabad',
        'rating': 4.6,
        'reviews': 4800,
        'location': 'Ashram Road, Ahmedabad, Gujarat',
        'price': '₹7,500',
        'pricePerNight': 7500,
        'description': 'Luxury riverside hotel on Ashram Road overlooking Sabarmati Riverfront with rooftop pool, award-winning dining, and premium spa.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Rooftop Lounge'],
        'images': [
            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
        ],
    },
    {
        'id': '19',
        'name': 'The House of MG',
        'rating': 4.7,
        'reviews': 3650,
        'location': 'Lal Darwaja, Ahmedabad, Gujarat',
        'price': '₹6,800',
        'pricePerNight': 6800,
        'description': 'Heritage boutique hotel in a beautifully restored 1920s mansion. Famous for its rooftop Agashiye restaurant serving authentic Gujarati thali.',
        'amenities': ['Free WiFi', 'Heritage', 'Restaurant', 'Room Service', 'Parking', 'Cultural Tours'],
        'images': [
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
            'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
        ],
    },
    {
        'id': '20',
        'name': 'ITC Narmada Ahmedabad',
        'rating': 4.8,
        'reviews': 5200,
        'location': 'Vastrapur, Ahmedabad, Gujarat',
        'price': '₹12,500',
        'pricePerNight': 12500,
        'description': 'ITC\'s luxury collection hotel featuring signature art-deco design, world-class dining at Pavilion, rooftop infinity pool, and Kaya Kalp spa.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Business Center', 'Rooftop Lounge'],
        'images': [
            'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
            'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
        ],
    },
    {
        'id': '21',
        'name': 'Courtyard by Marriott Ahmedabad',
        'rating': 4.4,
        'reviews': 3200,
        'location': 'Ramdev Nagar, Ahmedabad, Gujarat',
        'price': '₹5,800',
        'pricePerNight': 5800,
        'description': 'Modern business hotel near SG Highway with spacious rooms, MoMo Café restaurant, fitness center, and outdoor pool.',
        'amenities': ['Free WiFi', 'Pool', 'Restaurant', 'Gym', 'Room Service', 'Parking', 'Business Center'],
        'images': [
            'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
            'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800',
        ],
    },
    {
        'id': '22',
        'name': 'Novotel Ahmedabad',
        'rating': 4.3,
        'reviews': 2780,
        'location': 'SG Highway, Ahmedabad, Gujarat',
        'price': '₹5,200',
        'pricePerNight': 5200,
        'description': 'Contemporary Accor hotel on SG Highway with The Square restaurant, infinity pool, modern fitness center, and family-friendly amenities.',
        'amenities': ['Free WiFi', 'Pool', 'Restaurant', 'Gym', 'Kids Area', 'Parking', 'Bar'],
        'images': [
            'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
        ],
    },
    {
        'id': '23',
        'name': 'Taj Skyline Ahmedabad',
        'rating': 4.5,
        'reviews': 2100,
        'location': 'Airport Circle, Ahmedabad, Gujarat',
        'price': '₹9,500',
        'pricePerNight': 9500,
        'description': 'Premium Taj property near Ahmedabad airport with skyline views, luxury rooms, and signature Taj hospitality. Perfect for business and leisure travelers.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Airport Transfer'],
        'images': [
            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
        ],
    },
    {
        'id': '24',
        'name': 'Lemon Tree Premier Ahmedabad',
        'rating': 4.2,
        'reviews': 1890,
        'location': 'Navrangpura, Ahmedabad, Gujarat',
        'price': '₹4,500',
        'pricePerNight': 4500,
        'description': 'Vibrant mid-range hotel in the heart of Ahmedabad near Law Garden with quirky décor, Citrus Café, and excellent value for money.',
        'amenities': ['Free WiFi', 'Restaurant', 'Gym', 'Room Service', 'Parking', 'Bar'],
        'images': [
            'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
        ],
    },
    {
        'id': '25',
        'name': 'Tithal Beach Resort',
        'rating': 4.0,
        'reviews': 1250,
        'location': 'Tithal Beach Road, Valsad, Gujarat',
        'price': '₹3,200',
        'pricePerNight': 3200,
        'description': 'Beachfront resort on the black-sand Tithal Beach with sea-view rooms, garden area, and authentic South Gujarat cuisine.',
        'amenities': ['Beach Access', 'Restaurant', 'Garden', 'Parking', 'Room Service', 'Sea View'],
        'images': [
            'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
            'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800',
        ],
    },
    {
        'id': '26',
        'name': 'Hotel Valsad Inn',
        'rating': 3.9,
        'reviews': 890,
        'location': 'Station Road, Valsad, Gujarat',
        'price': '₹2,200',
        'pricePerNight': 2200,
        'description': 'Budget-friendly hotel near Valsad Railway Station with clean rooms, vegetarian restaurant, and easy access to Tithal Beach and Wilson Hills.',
        'amenities': ['Free WiFi', 'Restaurant', 'AC', 'Parking', 'Room Service'],
        'images': [
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
        ],
    },
    {
        'id': '27',
        'name': 'The Green Villa Valsad',
        'rating': 4.2,
        'reviews': 720,
        'location': 'Abrama Road, Valsad, Gujarat',
        'price': '₹3,800',
        'pricePerNight': 3800,
        'description': 'Eco-friendly boutique property surrounded by mango orchards with cottages, organic dining, and day trips to Parnera Hill Fort.',
        'amenities': ['Free WiFi', 'Garden', 'Restaurant', 'Organic Farm', 'Parking', 'Nature Walk'],
        'images': [
            'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        ],
    },
    {
        'id': '28',
        'name': 'Wilson Hills Retreat',
        'rating': 4.3,
        'reviews': 960,
        'location': 'Wilson Hills, Valsad, Gujarat',
        'price': '₹4,500',
        'pricePerNight': 4500,
        'description': 'Hill station retreat at Wilson Hills (750m altitude) offering misty mountain views, trekking trails, and peaceful getaway from city life.',
        'amenities': ['Mountain View', 'Restaurant', 'Trekking', 'Bonfire', 'Parking', 'Nature Trails'],
        'images': [
            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        ],
    },
    {
        'id': '29',
        'name': 'Regenta Resort Vadodara',
        'rating': 4.2,
        'reviews': 1680,
        'location': 'Waghodia Road, Vadodara, Gujarat',
        'price': '₹4,500',
        'pricePerNight': 4500,
        'description': 'Sprawling resort property on the outskirts of Vadodara with lush gardens, pool, spa, and weekend getaway packages.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Garden', 'Parking', 'Kids Area'],
        'images': [
            'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800',
            'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
        ],
    },
    {
        'id': '30',
        'name': 'Fortune Landmark Ahmedabad',
        'rating': 4.3,
        'reviews': 2450,
        'location': 'Usmanpura, Ahmedabad, Gujarat',
        'price': '₹4,800',
        'pricePerNight': 4800,
        'description': 'ITC\'s Fortune hotel brand offering reliable business hospitality near Ashram Road with Orchid multi-cuisine restaurant and The Oriental Pavilion.',
        'amenities': ['Free WiFi', 'Restaurant', 'Gym', 'Room Service', 'Parking', 'Business Center', 'Bar'],
        'images': [
            'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
            'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800',
        ],
    },
]

# Sample data for experiences - Indian Experiences
experiences_data = [
    {
        'id': '1',
        'rank': 1,
        'city': 'Jaipur',
        'title': 'Amer Fort & City Palace Tour with Elephant Ride',
        'rating': 4.9,
        'reviews': 6820,
        'price': '₹3,500',
    },
    {
        'id': '2',
        'rank': 2,
        'city': 'Varanasi',
        'title': 'Sunrise Boat Ride on Ganges + Aarti Ceremony',
        'rating': 4.8,
        'reviews': 4530,
        'price': '₹1,800',
    },
    {
        'id': '3',
        'rank': 3,
        'city': 'Kerala',
        'title': 'Alleppey Houseboat Cruise with Kerala Meals',
        'rating': 4.9,
        'reviews': 3890,
        'price': '₹8,500',
    },
    {
        'id': '4',
        'rank': 4,
        'city': 'Rishikesh',
        'title': 'White Water Rafting + Bungee Jump Adventure',
        'rating': 4.7,
        'reviews': 5210,
        'price': '₹4,200',
    },
    {
        'id': '5',
        'rank': 5,
        'city': 'Agra',
        'title': 'Sunrise Taj Mahal & Agra Fort Private Tour',
        'rating': 4.8,
        'reviews': 9150,
        'price': '₹2,500',
    },
    {
        'id': '6',
        'rank': 6,
        'city': 'Goa',
        'title': 'Grand Island Snorkeling Trip + Dolphin Safari',
        'rating': 4.6,
        'reviews': 3400,
        'price': '₹2,800',
    },
]

# Sample users database (in-memory)
users_db = {}

@app.route('/')
def home():
    return jsonify({
        'message': 'Welcome to Travel Agency API',
        'status': 'success',
        'endpoints': {
            'search': '/api/search?q=<query>',
            'hotels': '/api/hotels',
            'experiences': '/api/experiences',
            'auth': '/api/auth/login, /api/auth/register'
        }
    })

@app.route('/api/health')
def health():
    return jsonify({
        'status': 'healthy',
        'service': 'Travel Agency Backend'
    })

@app.route('/api/search')
def search():
    query = request.args.get('q', '').lower()
    category = request.args.get('category', 'all')
    min_price = request.args.get('min_price', 0, type=int)
    max_price = request.args.get('max_price', 100000, type=int)
    min_rating = request.args.get('min_rating', 0, type=float)
    
    results = {
        'hotels': [],
        'experiences': [],
        'query': query
    }
    
    if category in ['all', 'hotels']:
        for hotel in hotels_data:
            if (query in hotel['name'].lower() or 
                query in hotel['location'].lower() or
                query in hotel.get('description', '').lower()):
                if (hotel['pricePerNight'] >= min_price and 
                    hotel['pricePerNight'] <= max_price and
                    hotel['rating'] >= min_rating):
                    results['hotels'].append(hotel)
    
    if category in ['all', 'experiences']:
        for exp in experiences_data:
            if (query in exp['title'].lower() or 
                query in exp['city'].lower()):
                results['experiences'].append(exp)
    
    return jsonify({
        'status': 'success',
        'results': results,
        'total_hotels': len(results['hotels']),
        'total_experiences': len(results['experiences'])
    })

@app.route('/api/hotels')
def get_hotels():
    location = request.args.get('location', '').lower()
    sort_by = request.args.get('sort', 'rating')  # rating, price, reviews
    
    filtered_hotels = hotels_data.copy()
    
    if location:
        filtered_hotels = [h for h in filtered_hotels if location in h['location'].lower()]
    
    if sort_by == 'rating':
        filtered_hotels.sort(key=lambda x: x['rating'], reverse=True)
    elif sort_by == 'price':
        filtered_hotels.sort(key=lambda x: x['pricePerNight'])
    elif sort_by == 'reviews':
        filtered_hotels.sort(key=lambda x: x['reviews'], reverse=True)
    
    return jsonify({
        'status': 'success',
        'hotels': filtered_hotels,
        'total': len(filtered_hotels)
    })

@app.route('/api/hotels/<hotel_id>')
def get_hotel(hotel_id):
    hotel = next((h for h in hotels_data if h['id'] == hotel_id), None)
    if hotel:
        return jsonify({
            'status': 'success',
            'hotel': hotel
        })
    return jsonify({
        'status': 'error',
        'message': 'Hotel not found'
    }), 404

@app.route('/api/experiences')
def get_experiences():
    city = request.args.get('city', '').lower()
    
    filtered_experiences = experiences_data.copy()
    
    if city:
        filtered_experiences = [e for e in filtered_experiences if city in e['city'].lower()]
    
    return jsonify({
        'status': 'success',
        'experiences': filtered_experiences,
        'total': len(filtered_experiences)
    })

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if not data:
        return jsonify({'status': 'error', 'message': 'No data provided'}), 400
    
    email = data.get('email', '').lower()
    password = data.get('password', '')
    name = data.get('name', '')
    
    if not email or not password or not name:
        return jsonify({'status': 'error', 'message': 'Email, password, and name are required'}), 400
    
    if email in users_db:
        return jsonify({'status': 'error', 'message': 'User already exists'}), 400
    
    users_db[email] = {
        'email': email,
        'password': password,  # In production, use password hashing!
        'name': name,
        'avatar': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'
    }
    
    return jsonify({
        'status': 'success',
        'message': 'User registered successfully',
        'user': {
            'email': email,
            'name': name,
            'avatar': users_db[email]['avatar']
        }
    })

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not data:
        return jsonify({'status': 'error', 'message': 'No data provided'}), 400
    
    email = data.get('email', '').lower()
    password = data.get('password', '')
    
    if not email or not password:
        return jsonify({'status': 'error', 'message': 'Email and password are required'}), 400
    
    user = users_db.get(email)
    
    if not user or user['password'] != password:
        return jsonify({'status': 'error', 'message': 'Invalid credentials'}), 401
    
    return jsonify({
        'status': 'success',
        'message': 'Login successful',
        'user': {
            'email': user['email'],
            'name': user['name'],
            'avatar': user['avatar']
        }
    })

@app.route('/api/quote', methods=['POST'])
def get_quote():
    data = request.get_json()
    
    if not data:
        return jsonify({'status': 'error', 'message': 'No data provided'}), 400
    
    destination = data.get('destination', '')
    check_in = data.get('checkIn', '')
    check_out = data.get('checkOut', '')
    guests = data.get('guests', 1)
    
    # Calculate a mock quote
    base_price = 5000
    price_per_guest = 1500
    total = base_price + (guests * price_per_guest)
    
    return jsonify({
        'status': 'success',
        'quote': {
            'destination': destination,
            'checkIn': check_in,
            'checkOut': check_out,
            'guests': guests,
            'estimatedPrice': f'₹{total:,}',
            'priceBreakdown': {
                'basePrice': f'₹{base_price:,}',
                'guestCharges': f'₹{guests * price_per_guest:,}',
                'taxes': f'₹{int(total * 0.18):,}',
                'total': f'₹{int(total * 1.18):,}'
            }
        }
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
