const categoryMenuConfig = [
  {
    id: 'apartments',
    name: 'Apartments',
    icon: 'MdApartment',
    subcategories: [
      {
        id: 'studio',
        name: 'Studio Apartments',
        items: ['Furnished', 'Unfurnished', 'Semi-Furnished']
      },
      {
        id: '1bhk',
        name: '1 BHK Apartments',
        items: ['Furnished', 'Unfurnished', 'Semi-Furnished']
      },
      {
        id: '2bhk',
        name: '2 BHK Apartments',
        items: ['Furnished', 'Unfurnished', 'Semi-Furnished']
      },
      {
        id: '3bhk',
        name: '3 BHK Apartments',
        items: ['Furnished', 'Unfurnished', 'Semi-Furnished']
      },
      {
        id: 'luxury',
        name: 'Luxury Apartments',
        items: ['Premium', 'Penthouse', 'Duplex']
      }
    ]
  },
  {
    id: 'houses',
    name: 'Houses',
    icon: 'MdHome',
    subcategories: [
      {
        id: 'independent',
        name: 'Independent Houses',
        items: ['1 BHK House', '2 BHK House', '3 BHK House', '4+ BHK House']
      },
      {
        id: 'villas',
        name: 'Villas',
        items: ['2 BHK Villa', '3 BHK Villa', '4 BHK Villa', '5+ BHK Villa']
      },
      {
        id: 'duplex',
        name: 'Duplex Houses',
        items: ['2 BHK Duplex', '3 BHK Duplex', '4 BHK Duplex']
      },
      {
        id: 'farmhouse',
        name: 'Farmhouses',
        items: ['Weekend Farmhouse', 'Luxury Farmhouse', 'Budget Farmhouse']
      },
      {
        id: 'cottage',
        name: 'Cottages',
        items: ['Mountain Cottage', 'Beach Cottage', 'Garden Cottage']
      }
    ]
  },
  {
    id: 'cars',
    name: 'Cars',
    icon: 'MdDirectionsCar',
    subcategories: [
      {
        id: 'sedan',
        name: 'Sedans',
        items: ['Honda City', 'Toyota Camry', 'Hyundai Verna', 'Maruti Ciaz']
      },
      {
        id: 'suv',
        name: 'SUVs',
        items: ['Toyota Fortuner', 'Mahindra XUV700', 'Hyundai Creta', 'Kia Seltos']
      },
      {
        id: 'hatchback',
        name: 'Hatchbacks',
        items: ['Maruti Swift', 'Hyundai i20', 'Tata Altroz', 'Honda Jazz']
      },
      {
        id: 'luxury',
        name: 'Luxury Cars',
        items: ['BMW', 'Mercedes-Benz', 'Audi', 'Jaguar']
      },
      {
        id: 'electric',
        name: 'Electric Cars',
        items: ['Tata Nexon EV', 'MG ZS EV', 'Hyundai Kona', 'Mahindra eVerito']
      }
    ]
  },
  {
    id: 'bikes',
    name: 'Bikes',
    icon: 'MdTwoWheeler',
    subcategories: [
      {
        id: 'motorcycle',
        name: 'Motorcycles',
        items: ['Bajaj Pulsar', 'Yamaha R15', 'Honda CB Shine', 'TVS Apache']
      },
      {
        id: 'scooter',
        name: 'Scooters',
        items: ['Honda Activa', 'TVS Jupiter', 'Suzuki Access', 'Hero Maestro']
      },
      {
        id: 'bicycle',
        name: 'Bicycles',
        items: ['Mountain Bikes', 'Road Bikes', 'Hybrid Bikes', 'Kids Bikes']
      },
      {
        id: 'electric-bike',
        name: 'Electric Bikes',
        items: ['Electric Scooters', 'Electric Motorcycles', 'E-Bicycles']
      },
      {
        id: 'sports',
        name: 'Sports Bikes',
        items: ['Kawasaki Ninja', 'Yamaha R1', 'Ducati', 'BMW S1000RR']
      }
    ]
  },
  {
    id: 'electronics',
    name: 'Electronics',
    icon: 'MdDevices',
    subcategories: [
      {
        id: 'mobile',
        name: 'Mobile Phones',
        items: ['iPhone', 'Samsung Galaxy', 'OnePlus', 'Xiaomi']
      },
      {
        id: 'laptop',
        name: 'Laptops',
        items: ['MacBook', 'Dell Laptops', 'HP Laptops', 'Lenovo Laptops']
      },
      {
        id: 'tv',
        name: 'Televisions',
        items: ['Smart TVs', 'LED TVs', 'OLED TVs', '4K TVs']
      },
      {
        id: 'audio',
        name: 'Audio Systems',
        items: ['Bluetooth Speakers', 'Home Theater', 'Headphones', 'Soundbars']
      },
      {
        id: 'gaming',
        name: 'Gaming',
        items: ['Gaming Consoles', 'Gaming Laptops', 'Gaming Accessories']
      },
      {
        id: 'camera',
        name: 'Cameras',
        items: ['DSLR Cameras', 'Mirrorless Cameras', 'Action Cameras', 'Point & Shoot']
      }
    ]
  }
];

export default categoryMenuConfig;

