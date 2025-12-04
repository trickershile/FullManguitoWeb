import { Container } from 'react-bootstrap'
import ProductList from '@/components/product/ProductList'
import type { Product } from '@/components/product/ProductCard'

const PRODUCTS: Product[] = [
  {
    id: 'mango',
    name: 'Mango',
    price: 2.99,
    imageUrl:
      'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Fresh%20mango%20slices%20on%20white%20plate%2C%20studio%20lighting%2C%20photorealistic&image_size=square',
  },
  {
    id: 'apple',
    name: 'Manzana Roja',
    price: 1.25,
    imageUrl:
      'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Red%20apple%20slices%20arranged%20on%20white%20surface%2C%20high%20detail%2C%20photorealistic&image_size=square',
  },
  {
    id: 'banana',
    name: 'Plátano',
    price: 1.1,
    imageUrl:
      'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Banana%20slices%20neatly%20stacked%20on%20white%20background%2C%20clean%20studio%20shot%2C%20photorealistic&image_size=square',
  },
  {
    id: 'strawberry',
    name: 'Fresas',
    price: 3.5,
    imageUrl:
      'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Strawberry%20slices%20on%20white%20plate%20with%20mint%2C%20bright%20light%2C%20photorealistic&image_size=square',
  },
  {
    id: 'pineapple',
    name: 'Piña',
    price: 2.2,
    imageUrl:
      'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Pineapple%20chunks%20in%20a%20bowl%20on%20white%20background%2C%20studio%20lighting%2C%20photorealistic&image_size=square',
  },
]

export default function Shop() {
  return (
    <Container className="py-4">
      <h1 className="mb-4 text-center">Tienda de Frutas</h1>
      <ProductList products={PRODUCTS} />
    </Container>
  )
}
