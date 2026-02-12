from flask import Flask, jsonify, request
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app)

# Sample data for hotels
hotels_data = [
    {
        'id': '1',
        'name': 'The Oriental Jade Hotel',
        'rating': 5.0,
        'reviews': 5503,
        'location': 'Hanoi, Vietnam',
        'price': '₹8,500',
        'pricePerNight': 8500,
        'description': 'Experience luxury at its finest at The Oriental Jade Hotel.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking'],
        'images': [
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
            'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
        ],
    },
    {
        'id': '2',
        'name': 'Bespoke Trendy Hotel Hanoi',
        'rating': 5.0,
        'reviews': 5574,
        'location': 'Hanoi, Vietnam',
        'price': '₹7,200',
        'pricePerNight': 7200,
        'description': 'A boutique hotel offering unique design elements.',
        'amenities': ['Free WiFi', 'Restaurant', 'Bar', 'Room Service', 'Concierge'],
        'images': [
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
            'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
        ],
    },
    {
        'id': '3',
        'name': 'Lotte Hotel Hanoi',
        'rating': 4.9,
        'reviews': 2581,
        'location': 'Hanoi, Vietnam',
        'price': '₹12,000',
        'pricePerNight': 12000,
        'description': 'Five-star luxury hotel with panoramic city views.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking'],
        'images': [
            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
            'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
        ],
    },
    {
        'id': '4',
        'name': 'Taj Palace Mumbai',
        'rating': 4.8,
        'reviews': 8920,
        'location': 'Mumbai, India',
        'price': '₹15,000',
        'pricePerNight': 15000,
        'description': 'Iconic luxury hotel in the heart of Mumbai.',
        'amenities': ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking'],
        'images': [
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
            'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
        ],
    },
    {
        'id': '5',
        'name': 'Beach Resort Goa',
        'rating': 4.7,
        'reviews': 3456,
        'location': 'Goa, India',
        'price': '₹6,500',
        'pricePerNight': 6500,
        'description': 'Beautiful beachfront resort with stunning ocean views.',
        'amenities': ['Free WiFi', 'Pool', 'Beach Access', 'Restaurant', 'Bar', 'Water Sports'],
        'images': [
            'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
            'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800',
        ],
    },
]

# Sample data for experiences
experiences_data = [
    {
        'id': '1',
        'rank': 1,
        'city': 'Mexico City',
        'title': 'Balloon flight + pick up in CDMX + Breakfast in Cave',
        'rating': 4.9,
        'reviews': 4706,
        'price': '₹13,962',
    },
    {
        'id': '2',
        'rank': 2,
        'city': 'Rome',
        'title': 'Colosseum Arena Floor, Roman Forum and Palatine',
        'rating': 4.5,
        'reviews': 4035,
        'price': '₹5,835',
    },
    {
        'id': '3',
        'rank': 3,
        'city': 'Goa',
        'title': 'Sunset Cruise with Dinner and Live Music',
        'rating': 4.8,
        'reviews': 2156,
        'price': '₹3,500',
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
