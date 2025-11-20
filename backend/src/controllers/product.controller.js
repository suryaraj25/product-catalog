const Product = require('../models/product.model.js');

const extendedProducts = [
 {
    _id: '7',
    name: '4K Ultra HD Smart TV',
    description: '55" QLED TV with smart capabilities and HDR support',
    category: 'Electronics',
    brand: 'AudioPro', 
    price: 799.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1593349480506-8433634cdcbe?w=400&h=400&fit=crop'
  },
 {
    _id: '8',
    name: 'Gaming Laptop',
    description: '15.6" RTX 3060 laptop with 16GB RAM and 1TB SSD',
    category: 'Electronics',
    brand: 'GameTech',
    price: 1499.99,
    rating: 4.8,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1496181133205-29c58c999a8d?w=400&h=400&fit=crop'
  },
  {
    _id: '9',
    name: 'Wireless Charging Pad',
    description: '15W fast wireless charging for all Qi enabled devices',
    category: 'Electronics',
    brand: 'TechMaster',
    price: 39.99,
    rating: 4.3,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1606220588911-5d3e9c0a9d0c?w=400&h=400&fit=crop'
  },
  {
    _id: '10',
    name: 'Noise Cancelling Earbuds',
    description: 'Active noise cancellation with 40 hour battery life',
    category: 'Electronics',
    brand: 'AudioPro',
    price: 149.99,
    rating: 4.6,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop'
  },
  {
     _id: '11',
    name: 'External SSD 2TB',
    description: 'Portable SSD with USB 3.2 and shock resistant casing',
    category: 'Electronics',
    brand: 'TechMaster',
    price: 179.99,
    rating: 4.9,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1624704378989-9d7a32e8a09c?w=400&h=400&fit=crop'
  },

  {
    _id: '12',
    name: 'Smart Watch Series 5',
    description: 'Health monitoring, GPS and always-on display',
    category: 'Wearables',
    brand: 'FitTech',
    price: 249.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop'
  },
  {
    _id: '13',
    name: 'AR Fitness Glasses',
    description: 'Augmented reality glasses to guide your workouts',
    category: 'Wearables',
    brand: 'FitTech',
    price: 199.99,
    rating: 4.4,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=400&fit=crop'
  },
  {
    _id: '14',
    name: 'Wireless Earbuds Pro',
    description: 'Active noise cancellation and custom noise control',
    category: 'Wearables',
    brand: 'AudioPro',
    price: 179.99,
    rating: 4.8,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop'
  },
  {
    _id: '15',
    name: 'Heart Rate Monitor Band',
    description: 'Waterproof band with 24/7 heart rate and sleep tracking',
    category: 'Wearables',
    brand: 'FitTech',
    price: 59.99,
    rating: 4.5,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1617649473648-3b6d4d3e7d3b?w=400&h=400&fit=crop'
  },
  {
    _id: '16',
    name: 'VR Headset',
    description: 'Immersive VR experience with high resolution display',
    category: 'Wearables',
    brand: 'GameTech',
    price: 399.99,
    rating: 4.6,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1622564502529-9b3a3e9f7d1d?w=400&h=400&fit=crop'
  },

  {
    _id: '17',
    name: 'Modern Dining Table',
    description: '6-seater marble dining table with metal legs',
    category: 'Furniture',
    brand: 'ComfortPlus',
    price: 599.99,
    rating: 4.8,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&h=400&fit=crop'
  },
  {
    _id: '18',
    name: 'Leather Sofa Set',
    description: '3 seater leather sofa with chaise lounge',
    category: 'Furniture',
    brand: 'ComfortPlus',
    price: 1299.99,
    rating: 4.9,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1555043722-452c6b3d3e89?w=400&h=400&fit=crop'
  },
  {
    _id: '19',
    name: 'Floating Bookshelf',
    description: 'Wall mounted shelf set of 3',
    category: 'Furniture',
    brand: 'HomeEssentials',
    price: 129.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1582582494705-2b0c8d97d2f9?w=400&h=400&fit=crop'
  },
  {
    _id: '20',
    name: 'Adjustable Standing Desk',
    description: 'Electric height adjustable desk with memory settings',
    category: 'Furniture',
    brand: 'ComfortPlus',
    price: 499.99,
    rating: 4.8,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&h=400&fit=crop'
  },
    {
    _id: '21',
    name: 'Wooden Bed Frame',
    description: 'King size solid wood bed frame with headboard',
    category: 'Furniture',
    brand: 'HomeEssentials',
    price: 349.99,
    rating: 4.6,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop'
  },

  {
    _id: '22',
    name: 'Smart Refrigerator',
    description: '4-door fridge with Wi-Fi connectivity and drink dispenser',
    category: 'Home Appliances',
    brand: 'HomeEssentials',
    price: 2199.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1570523740275-5e0d5e7b2e2d?w=400&h=400&fit=crop'
  },
  {
    _id: '23',
    name: 'Air Fryer XXL',
    description: '6 quart air fryer with multiple cooking modes',
    category: 'Home Appliances',
    brand: 'HomeEssentials',
    price: 129.99,
    rating: 4.8,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1626805075296-4681b4e542f8?w=400&h=400&fit=crop'
  },
  {
    _id: '24',
    name: 'Smart Vacuum Cleaner',
    description: 'Cordless vacuum with automatic dust collection',
    category: 'Home Appliances',
    brand: 'EcoLiving',
    price: 399.99,
    rating: 4.5,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1626808642875-0e545b6c35da?w=400&h=400&fit=crop'
  },
  {
    _id: '25',
    name: 'Espresso Machine',
    description: 'Semi-automatic espresso machine with milk frother',
    category: 'Home Appliances',
    brand: 'LightCo',
    price: 299.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=400&fit=crop'
  },
  {
    _id: '26',
    name: 'Robot Vacuum',
    description: '2100 sq ft coverage with voice assistant integration',
    category: 'Home Appliances',
    brand: 'TechMaster',
    price: 499.99,
    rating: 4.6,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1626808642875-0e545b6c35da?w=400&h=400&fit=crop'
  },

  {
    _id: '27',
    name: 'Leather Portfolio',
    description: 'A4 portfolio with multiple compartments',
    category: 'Accessories',
    brand: 'StyleHub',
    price: 79.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop'
  },
  {
    _id: '28',
    name: 'Designer Sunglasses',
    description: 'UV protected sunglasses with polarized lenses',
    category: 'Accessories',
    brand: 'StyleHub',
    price: 149.99,
    rating: 4.5,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1577803645773-f352d17a6b68?w=400&h=400&fit=crop'
  },
  {
    _id: '29',
    name: 'Wireless Keyboard & Mouse',
    description: '2.4 GHz wireless combo with ergonomic design',
    category: 'Accessories',
    brand: 'TechMaster',
    price: 59.99,
    rating: 4.4,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop'
  },
  {
    _id: '30',
    name: 'Premium Backpack',
    description: 'Laptop friendly backpack with anti-theft features',
    category: 'Accessories',
    brand: 'StyleHub',
    price: 89.99,
    rating: 4.6,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=400&fit=crop'
  },
  {
    _id: '31',
    name: 'Smart Ring',
    description: 'Fitness tracking ring with sleep analysis',
    category: 'Accessories',
    brand: 'FitTech',
    price: 99.99,
    rating: 4.3,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=400&fit=crop'
  },

  {
    _id: '32',
    name: 'Gaming Monitor 27"',
    description: '144Hz refresh rate with 1ms response time',
    category: 'Gaming',
    brand: 'GameTech',
    price: 299.99,
    rating: 4.8,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1527731121059-b8e2a1c7c1b3?w=400&h=400&fit=crop'
  },
  {
    _id: '33',
    name: 'Mechanical Keyboard RGB',
    description: 'Custom mechanical keyboard with programmable RGB',
    category: 'Gaming',
    brand: 'GameTech',
    price: 129.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop'
  },
  {
    _id: '34',
    name: 'Gaming Chair',
    description: 'Ergonomic gaming chair with lumbar support',
    category: 'Gaming',
    brand: 'ComfortPlus',
    price: 199.99,
    rating: 4.9,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=400&fit=crop'
  },
  {
    _id: '35',
    name: 'Gaming Mouse',
    description: 'High precision 26000 DPI gaming mouse',
    category: 'Gaming',
    brand: 'GameTech',
    price: 49.99,
    rating: 4.6,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1615996001376-c7d0c2d8a529?w=400&h=400&fit=crop'
  },
  {
    _id: '36',
    name: 'PC Gaming Setup Bundle',
    description: 'Bundle includes monitor, keyboard, mouse and chair',
    category: 'Gaming',
    brand: 'GameTech',
    price: 799.99,
    rating: 4.8,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop'
  },

  {
    _id: '37',
    name: 'Smart Doorbell Camera',
    description: 'Wi-Fi video doorbell with night vision',
    category: 'Smart Home',
    brand: 'TechMaster',
    price: 149.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1563014959-7aaa83350992?w=400&h=400&fit=crop'
  },
  {
    _id: '38',
    name: 'Smart Thermostat',
    description: 'Wi-Fi enabled thermostat with voice control',
    category: 'Smart Home',
    brand: 'EcoLiving',
    price: 99.99,
    rating: 4.6,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop'
  },
  {
    _id: '39',
    name: 'Smart Lights Bulb',
    description: 'RGB LED bulb controllable via app',
    category: 'Smart Home',
    brand: 'LightCo',
    price: 29.99,
    rating: 4.5,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1621702135479-71412846d48e?w=400&h=400&fit=crop'
  },
  {
    _id: '40',
    name: 'Security Camera',
    description: 'Outdoor Wi-Fi security camera with motion detection',
    category: 'Smart Home',
    brand: 'TechMaster',
    price: 79.99,
    rating: 4.4,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1563014959-7aaa83350992?w=400&h=400&fit=crop'
  },
  {
    _id: '41',
    name: 'Smart Plug',
    description: 'Wi-Fi smart plug to control any appliance',
    category: 'Smart Home',
    brand: 'EcoLiving',
    price: 24.99,
    rating: 4.3,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop'
  },

  {
    _id: '42',
    name: 'Multi-Function Blender',
    description: 'Blades for ice, meat and vegetables',
    category: 'Kitchen',
    brand: 'HomeEssentials',
    price: 89.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1570523740275-5e0d5e7b2e2d?w=400&h=400&fit=crop'
  },
  {
    _id: '43',
    name: 'Electric Kettle',
    description: 'Rapid boil kettle with auto shut-off',
    category: 'Kitchen',
    brand: 'LightCo',
    price: 39.99,
    rating: 4.6,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1563396783967-5f1d4e9e0a0d?w=400&h=400&fit=crop'
  },
  {
    _id: '44',
    name: 'Non-Stick Cookware Set',
    description: '5 piece set with pots and pans',
    category: 'Kitchen',
    brand: 'HomeEssentials',
    price: 199.99,
    rating: 4.8,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400&h=400&fit=crop'
  },
  {
    _id: '45',
    name: 'Coffee Maker',
    description: 'Programmable drip coffee maker with timer',
    category: 'Kitchen',
    brand: 'LightCo',
    price: 69.99,
    rating: 4.5,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=400&fit=crop'
  },
  {
    _id: '46',
    name: 'Premium Yoga Mat',
    description: 'Non-slip, eco-friendly yoga mat',
    category: 'Sports',
    brand: 'SportFlex',
    price: 49.99,
    rating: 4.8,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop'
  },
  {
    _id: '47',
    name: 'Dumbbell Set  8kg',
    description: 'Adjustable dumbbells 2x4kg',
    category: 'Sports',
    brand: 'SportFlex',
    price: 199.99,
    rating: 4.7,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1534367507879-0c4f9e8d7e1e?w=400&h=400&fit=crop'
  },
  {
    _id: '48',
    name: 'Running Shoes',
    description: 'Breathable running shoes with cushioned sole',
    category: 'Sports',
    brand: 'SportFlex',
    price: 89.99,
    rating: 4.6,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop'
  },
  {
    _id: '49',
    name: 'Fitness Band',
    description: 'Tracks steps, heart rate, and sleep',
    category: 'Sports',
    brand: 'FitTech',
    price: 49.99,
    rating: 4.5,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1617649473648-3b6d4d3e7d3b?w=400&h=400&fit=crop'
  },
  {
    _id: '50',
    name: 'Bicycle',
    description: 'Mountain bike 21-speed with shock absorbers',
    category: 'Sports',
    brand: 'SportFlex',
    price: 599.99,
    rating: 4.9,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400&h=400&fit=crop'
  },
];


const sampleProducts = [
  {
    _id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality audio with noise cancellation and 30-hour battery life',
    category: 'Electronics',
    brand: 'AudioPro',
    price: 299.99,
    rating: 4.8,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
  },
  {
    _id: '2',
    name: 'Smart Fitness Watch',
    description: 'Track your health and fitness goals with advanced sensors',
    category: 'Wearables',
    brand: 'FitTech',
    price: 199.99,
    rating: 4.5,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'
  },
  {
    _id: '3',
    name: 'Ergonomic Office Chair',
    description: 'Comfortable seating with lumbar support for long work hours',
    category: 'Furniture',
    brand: 'ComfortPlus',
    price: 449.99,
    rating: 4.9,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=400&fit=crop'
  },
  {
    _id: '4',
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit with tactile switches for the ultimate gaming experience',
    category: 'Electronics',
    brand: 'GameTech',
    price: 149.99,
    rating: 4.6,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop'
  },
  {
    _id: '5',
    name: 'Minimalist Desk Lamp',
    description: 'Adjustable LED lamp with touch controls and USB charging',
    category: 'Furniture',
    brand: 'LightCo',
    price: 79.99,
    rating: 4.7,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop'
  },
  {
    _id: '6',
    name: 'Portable Bluetooth Speaker',
    description: 'Waterproof speaker with 12-hour battery and deep bass',
    category: 'Electronics',
    brand: 'AudioPro',
    price: 89.99,
    rating: 4.4,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop'
  },
  ...extendedProducts,
];

const seedProducts = async () => {
    try {
      
        if (await Product.countDocuments() === 0) {
          
             const productsToInsert = sampleProducts.map(p => ({
                 name: p.name,
                 description: p.description,
                 category: p.category,
                 brand: p.brand,
                 price: p.price,
                 rating: p.rating,
                 stockStatus: p.stockStatus,
                 image: p.image,
             }));

            await Product.insertMany(productsToInsert);
            console.log('Sample products seeded successfully!');
        }
    } catch (error) {
        console.error('Error seeding products:', error.message);
    }
}

const getProducts = async (req, res) => {
    await seedProducts(); 

    const pageSize = 5; 
    const page = Number(req.query.pageNumber) || 1;

    let query = {};

    if (req.query.keyword) {
        query.$or = [
            { name: { $regex: req.query.keyword, $options: 'i' } },
            { description: { $regex: req.query.keyword, $options: 'i' } }
        ];
    }

    if (req.query.category) { query.category = req.query.category; }

    if (req.query.brand) { query.brand = req.query.brand; }
    
    if (req.query.priceRange) {
        const [minStr, maxStr] = req.query.priceRange.split('-');
        const min = Number(minStr) || 0;
        const max = Number(maxStr);
        
        query.price = {};
        if (minStr) query.price.$gte = min;
        if (maxStr) query.price.$lte = max;
    }

     if (req.query.rating) {
        query.rating = { $gte: Number(req.query.rating) };
    }


    const count = await Product.countDocuments(query);
    const products = await Product.find(query)
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    
    if (products.length === 0 && Object.keys(req.query).length > 0) {
         return res.status(200).json({ 
             products: [], 
             page: 1, 
             pages: 0, 
             message: "No results found." 
         });
    }

    res.json({
        products,
        page,
        pages: Math.ceil(count / pageSize),
        totalProducts: count,
    });
};

module.exports = { getProducts };