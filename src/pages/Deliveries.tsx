import { Container } from 'react-bootstrap'

export default function Deliveries() {
  return (
    <Container className="py-5">
      <h1 className="mb-3">Políticas y Guía de Entregas</h1>
      <p className="text-muted mb-4">Conoce cómo y cuándo entregamos tus frutas frescas.</p>

      <h2 className="h5 mt-4">Zonas y Horarios</h2>
      <ul className="mb-4">
        <li>Entregas en zona urbana: Lunes a Sábado, 9:00–19:00.</li>
        <li>Entregas en zona periférica: Martes y Viernes, 10:00–18:00.</li>
        <li>Pedidos realizados después de las 17:00 se preparan al día siguiente.</li>
      </ul>

      <h2 className="h5 mt-4">Tiempos de Preparación</h2>
      <ul className="mb-4">
        <li>Pedidos estándar: 2–6 horas.</li>
        <li>Pedidos grandes o mayoristas: 24–48 horas.</li>
      </ul>

      <h2 className="h5 mt-4">Políticas de Entrega</h2>
      <ul className="mb-4">
        <li>Si no se puede entregar, reprogramamos dentro de las siguientes 24 horas.</li>
        <li>Verifica la calidad al recibir; reemplazamos piezas dañadas reportadas en 24 horas.</li>
        <li>Dirección y contacto deben ser precisos para evitar retrasos.</li>
      </ul>

      <h2 className="h5 mt-4">Costos y Envío Gratis</h2>
      <ul className="mb-4">
        <li>Tarifa fija en zona urbana; costo variable en zona periférica según distancia.</li>
        <li>Envío gratis en pedidos superiores a $25 en zona urbana.</li>
      </ul>

      <h2 className="h5 mt-4">Seguimiento y Soporte</h2>
      <ul className="mb-4">
        <li>Recibirás un correo con estado del pedido y ventana de entrega.</li>
        <li>Soporte por chat y teléfono de 8:00–20:00.</li>
      </ul>
    </Container>
  )
}

