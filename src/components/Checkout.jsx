import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { createOrder } from '../firebase/services';

function Checkout() {
  const { user } = useAuth();
  const { cart, totalPrice, clear } = useContext(CartContext);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState('');

  const handleConfirmOrder = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const orderData = {
        buyer: {
          uid: user.uid,
          email: user.email,
          name: name.trim(),
          phone: phone.trim(),
        },
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        total: totalPrice,
      };

      const generatedId = await createOrder(orderData);
      setOrderId(generatedId);
      clear();
    } catch (err) {
      console.error('Error al generar la orden:', err);
      setError('No se pudo procesar tu reserva. Intentá nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <section className="cart-container empty-cart">
        <h2>¡Reserva confirmada en TripWise!</h2>
        <p>Tu orden fue registrada con éxito en nuestra base de datos.</p>
        <p style={{ padding: '0.75rem 1rem', background: '#f1f5f9', borderRadius: '6px', fontWeight: '600', margin: '1rem 0' }}>
          ID de orden: {orderId}
        </p>
        <Link to="/" className="item-btn">
          Volver al catálogo
        </Link>
      </section>
    );
  }

  return (
    <section style={{ maxWidth: '500px', margin: '3rem auto', padding: '2rem', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)' }}>
      <h2 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>Finalizar Reserva</h2>
      <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        Comprando como <strong>{user?.email}</strong> · Total: <strong>USD {totalPrice}</strong>
      </p>

      {error && <p style={{ color: '#dc2626', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</p>}

      <form onSubmit={handleConfirmOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          placeholder="Nombre completo del pasajero"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <input
          type="tel"
          placeholder="Teléfono de contacto"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <button
          type="submit"
          disabled={loading}
          className="item-btn"
          style={{ width: '100%', padding: '0.85rem', cursor: 'pointer' }}
        >
          {loading ? 'Generando orden...' : 'Confirmar compra'}
        </button>
      </form>
    </section>
  );
}

export default Checkout;