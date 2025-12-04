import { useState, useEffect, useCallback } from 'react'
import { Container, Row, Col, Card, Table, Badge } from 'react-bootstrap'
import { 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Package, 
  TrendingUp,
  TrendingDown
} from 'lucide-react'
import { Line, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { supabase, Order } from '../../lib/supabase'
import { formatCLP } from '@/utils/currency'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

export default function Dashboard() {
  const [metrics, setMetrics] = useState({
    totalSales: 0,
    pendingOrders: 0,
    activeUsers: 0,
    lowStockProducts: 0,
    offersActive: 0
  })
  const [recentOrders, setRecentOrders] = useState<Order[]>([])
  type LineDataset = { label: string; data: number[]; borderColor: string; backgroundColor: string; tension: number }
  type LineChartData = { labels: string[]; datasets: LineDataset[] }
  type DoughnutDataset = { data: number[]; backgroundColor: string[] }
  type DoughnutChartData = { labels: string[]; datasets: DoughnutDataset[] }

  const [salesData, setSalesData] = useState<LineChartData | null>(null)
  const [categoryData, setCategoryData] = useState<DoughnutChartData | null>(null)

  const fetchDashboardData = useCallback(async () => {
    try {
      const { data: orders } = await supabase.from('orders').select('*')
      const { data: products } = await supabase.from('products').select('*')
      const { data: users } = await supabase.from('users').select('*')

      if (orders && products && users) {
        const totalSales = orders
          .filter(order => order.status === 'delivered')
          .reduce((sum, order) => sum + Number(order.total_amount), 0)

        const pendingOrders = orders.filter(order => order.status === 'pending').length
        const activeUsers = users.filter(user => user.is_active).length
        const lowStockProducts = products.filter(product => product.stock < 10).length
        const offersActive = products.filter(product => product.is_offer).length

        setMetrics({ totalSales, pendingOrders, activeUsers, lowStockProducts, offersActive })

        const sortedOrders = orders
          .sort((a, b) => new Date(b.order_date).getTime() - new Date(a.order_date).getTime())
          .slice(0, 10)
        setRecentOrders(sortedOrders)

        const monthlySales = processMonthlySales(orders)
        setSalesData({ labels: monthlySales.labels, datasets: [{ label: 'Ventas del Mes', data: monthlySales.data, borderColor: 'rgb(37, 99, 235)', backgroundColor: 'rgba(37, 99, 235, 0.1)', tension: 0.4 }] })

        const categorySales = processCategorySales(orders)
        setCategoryData({ labels: categorySales.labels, datasets: [{ data: categorySales.data, backgroundColor: ['rgba(37, 99, 235, 0.8)', 'rgba(16, 185, 129, 0.8)', 'rgba(245, 158, 11, 0.8)', 'rgba(239, 68, 68, 0.8)', 'rgba(139, 92, 246, 0.8)'] }] })
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    }
  }, [])

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  const processMonthlySales = (orders: Order[]) => {
    const monthlyData: { [key: string]: number } = {}
    
    orders.forEach(order => {
      if (order.status === 'delivered') {
        const month = new Date(order.order_date).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' })
        monthlyData[month] = (monthlyData[month] || 0) + Number(order.total_amount)
      }
    })

    return {
      labels: Object.keys(monthlyData),
      data: Object.values(monthlyData)
    }
  }

  const processCategorySales = (orders: Order[]) => {
    const categoryData: { [key: string]: number } = {}
    
    orders.forEach(order => {
      if (order.status === 'delivered') {
        // This is a simplified version - in real app you'd need order_items
        const category = 'General'
        categoryData[category] = (categoryData[category] || 0) + Number(order.total_amount)
      }
    })

    return {
      labels: Object.keys(categoryData),
      data: Object.values(categoryData)
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: { [key: string]: string } = {
      pending: 'warning',
      processing: 'info',
      shipped: 'primary',
      delivered: 'success',
      cancelled: 'danger'
    }
    const labels: { [key: string]: string } = {
      pending: 'Pendiente',
      processing: 'Procesando',
      shipped: 'Enviado',
      delivered: 'Entregado',
      cancelled: 'Cancelado'
    }
    return <Badge bg={variants[status]}>{labels[status]}</Badge>
  }

  interface MetricCardProps {
    title: string
    value: string | number
    icon: React.ComponentType<{ size?: number | string; className?: string }>
    trend?: 'up' | 'down'
    trendValue?: string | number
  }
  const MetricCard = ({ title, value, icon: Icon, trend, trendValue }: MetricCardProps) => (
    <Card className="border-0 shadow-sm h-100">
      <Card.Body className="d-flex align-items-center">
        <div className="flex-shrink-0">
          <div className="bg-primary bg-opacity-10 rounded-3 p-3">
            <Icon size={24} className="text-primary" />
          </div>
        </div>
        <div className="flex-grow-1 ms-3">
          <h6 className="text-muted mb-1">{title}</h6>
          <h3 className="mb-0">{value}</h3>
          {trend && (
            <small className={`d-flex align-items-center ${trend === 'up' ? 'text-success' : 'text-danger'}`}>
              {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span className="ms-1">{trendValue}%</span>
            </small>
          )}
        </div>
      </Card.Body>
    </Card>
  )

  return (
    <Container fluid className="py-4">
      {/* Metrics Cards */}
      <Row className="mb-4 g-3">
        <Col md={6} lg={3}>
          <MetricCard
            title="Ventas Totales"
            value={`$${metrics.totalSales.toLocaleString()}`}
            icon={DollarSign}
            trend="up"
            trendValue="12"
          />
        </Col>
        <Col md={6} lg={3}>
          <MetricCard
            title="Pedidos Pendientes"
            value={metrics.pendingOrders}
            icon={ShoppingCart}
            trend="down"
            trendValue="8"
          />
        </Col>
        <Col md={6} lg={3}>
          <MetricCard
            title="Usuarios Activos"
            value={metrics.activeUsers}
            icon={Users}
            trend="up"
            trendValue="5"
          />
        </Col>
        <Col md={6} lg={3}>
          <MetricCard
            title="Stock Bajo"
            value={metrics.lowStockProducts}
            icon={Package}
            trend="up"
            trendValue="15"
          />
        </Col>
        <Col md={6} lg={3}>
          <MetricCard
            title="Ofertas Activas"
            value={metrics.offersActive}
            icon={TrendingUp}
          />
        </Col>
      </Row>

      {/* Charts */}
      <Row className="mb-4 g-3">
        <Col lg={8}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-transparent">
              <h5 className="mb-0">Ventas Mensuales</h5>
            </Card.Header>
            <Card.Body>
              {salesData && (
                <div style={{ height: 300 }}>
                  <Line 
                    data={salesData} 
                    options={{ 
                      responsive: true, 
                      maintainAspectRatio: false
                    }} 
                  />
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-transparent">
              <h5 className="mb-0">Ventas por Categoría</h5>
            </Card.Header>
            <Card.Body>
              {categoryData && (
                <div style={{ height: 300 }}>
                  <Doughnut 
                    data={categoryData} 
                    options={{ 
                      responsive: true, 
                      maintainAspectRatio: false
                    }} 
                  />
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Orders */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-transparent">
          <h5 className="mb-0">Pedidos Recientes</h5>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive hover className="mb-0">
            <thead className="table-light">
              <tr>
                <th>Número de Pedido</th>
                <th>Cliente</th>
                <th>Monto</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.order_number}</td>
                  <td>{order.customer_info?.name || 'N/A'}</td>
                  <td>{formatCLP(Number(order.total_amount))}</td>
                  <td>{getStatusBadge(order.status)}</td>
                  <td>{new Date(order.order_date).toLocaleDateString('es-ES')}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          {recentOrders.length === 0 && (
            <div className="text-center py-4 text-muted">
              No hay pedidos recientes
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  )
}
