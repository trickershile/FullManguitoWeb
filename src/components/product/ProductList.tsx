import { Row, Col } from 'react-bootstrap'
import ProductCard, { Product } from './ProductCard'

type Props = {
  products: Product[]
  onAdd?: (product: Product) => void
}

export default function ProductList({ products, onAdd }: Props) {
  return (
    <Row className="g-4">
      {products.map((p) => (
        <Col key={p.id} xs={12} sm={6} md={4} lg={3}>
          <ProductCard product={p} onAdd={onAdd} />
        </Col>
      ))}
    </Row>
  )
}

