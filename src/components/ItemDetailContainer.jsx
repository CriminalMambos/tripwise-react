import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../firebase/services';
import ItemDetail from './ItemDetail';

function ItemDetailContainer() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getProductById(itemId);
        setProduct(response);
      } catch (err) {
        console.error('Error al cargar el detalle del producto:', err);
        setError(err.message || 'No pudimos cargar el detalle de este producto.');
      } finally {
        setLoading(false);
      }
    };

    if (itemId) {
      fetchProduct();
    }
  }, [itemId]);

  if (loading) {
    return <p className="loading-text">Cargando detalles del viaje...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  return (
    <section className="item-detail-container">
      {product && <ItemDetail {...product} />}
    </section>
  );
}

export default ItemDetailContainer;