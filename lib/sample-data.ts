import { hashSync } from 'bcrypt-ts-edge'

const sampleData = {
  users: [
    {
      name: 'John',
      email: 'admin@example.com',
      password: hashSync('123456', 10),
      role: 'admin',
    },
    {
      name: 'Jane',
      email: 'jane@example.com',
      password: hashSync('123456', 10),
      role: 'user',
    },
  ],
  products: [
    {
      name: 'LOOSE FIT PIQUE JOGGER SWEATSHIRT',
      slug: 'loose-fit-pique-jogger-sweatshirt',
      category: "Men's Sweatshirts",
      images: ['/assets/images/p1-1.jpeg', '/assets/images/p1-2.jpeg'],
      price: '59.99',
      brand: 'Nike',
      rating: '4.5',
      numReviews: 10,
      stock: 5,
      description:
        'Lacoste sporting elegance with an urban twist. Fall in love with this loose, cozy sweatshirt in super-comfortable double-face piqué.',
      isFeatured: true,
      banner: '/assets/images/banner-1.jpeg',
    },
    {
      name: 'LACOSTE TENNIS TRACKSUIT PANTS',
      slug: 'lacoste-tennis-tracksuit-pants',
      category: "Men's Pants",
      images: ['/assets/images/p2-1.jpeg', '/assets/images/p2-2.jpeg'],
      price: '79.95',
      brand: 'Lacoste',
      rating: '4.2',
      numReviews: 8,
      stock: 10,
      description:
        'Hit the courts in these sleek tracksuit pants, designed for optimal performance and style.',
      isFeatured: true,
      banner: '/assets/images/banner-2.jpeg',
    },
    {
      name: 'SLIM FIT LACOSTE POLO SHIRT',
      slug: 'slim-fit-lacoste-polo-shirt',
      category: "Men's Shirts",
      images: ['/assets/images/p3-1.jpeg', '/assets/images/p3-2.jpeg'],
      price: '89.95',
      brand: 'Lacoste',
      rating: '4.9',
      numReviews: 12,
      stock: 15,
      description:
        'A classic polo shirt that combines elegance and comfort for any occasion.',
      banner: '/assets/images/banner-1.jpeg',
    },
    {
      name: 'REGULAR FIT JOGGER PANTS',
      slug: 'regular-fit-jogger-pants',
      category: "Men's Pants",
      images: ['/assets/images/p4-1.jpeg', '/assets/images/p4-2.jpeg'],
      price: '49.95',
      brand: 'Adidas',
      rating: '4.3',
      numReviews: 6,
      stock: 20,
      description:
        'Comfortable jogger pants perfect for both athletic activities and casual wear.',
      banner: '/assets/images/banner-2.jpeg',
    },
  ],
}

export default sampleData
