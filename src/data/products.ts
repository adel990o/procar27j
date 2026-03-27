export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: 'service' | 'accessory'
}

const products: Array<Product> = [
  // Services
  {
    id: 1,
    name: 'Basic Exterior Wash',
    category: 'service',
    image: '/placeholder.png',
    description: 'A thorough exterior hand wash, wheel cleaning, and tire dressing. Perfect for a quick refresh of your vehicle\'s appearance. We use premium pH-neutral soaps to protect your paint.',
    shortDescription: 'Quick exterior hand wash and tire dressing.',
    price: 30,
  },
  {
    id: 2,
    name: 'Full Interior & Exterior Detail',
    category: 'service',
    image: '/placeholder.png',
    description: 'Complete inside and out cleaning. Includes our Basic Exterior Wash, plus interior vacuuming, dashboard wiping, window cleaning, and leather conditioning. Leaves your car feeling brand new.',
    shortDescription: 'Complete detail for inside and outside your car.',
    price: 150,
  },
  {
    id: 3,
    name: 'Premium Ceramic Coating',
    category: 'service',
    image: '/placeholder.png',
    description: 'Long-lasting paint protection that provides incredible gloss and water repellency. Includes full paint correction (polishing) before application. Protection lasts up to 3 years.',
    shortDescription: 'Ultimate paint protection and gloss enhancement.',
    price: 800,
  },
  
  // Accessories
  {
    id: 4,
    name: 'Premium Microfiber Towel Set',
    category: 'accessory',
    image: '/placeholder.png',
    description: 'A set of 5 ultra-plush, edge-less microfiber towels. Perfect for drying, buffing wax, or applying quick detailers without scratching your paint.',
    shortDescription: 'Ultra-plush towels for safe, scratch-free detailing.',
    price: 25,
  },
  {
    id: 5,
    name: 'Interior Leather Cleaner & Conditioner',
    category: 'accessory',
    image: '/placeholder.png',
    description: 'Two-in-one formula that safely cleans dirt from leather surfaces while moisturizing to prevent cracking and fading. Leaves a non-greasy, matte finish.',
    shortDescription: 'Cleans and protects your car\'s leather interior.',
    price: 18,
  },
  {
    id: 6,
    name: 'All-Weather Floor Mats',
    category: 'accessory',
    image: '/placeholder.png',
    description: 'Heavy-duty rubber floor mats designed to trap water, mud, and dirt. Universal fit that can be trimmed for your specific vehicle. Set of 4 (front and rear).',
    shortDescription: 'Durable rubber mats to protect your car\'s carpet.',
    price: 45,
  }
]

export default products
