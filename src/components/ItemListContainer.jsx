import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProducts, getProductsByCategory } from '../firebase/services';
import ItemList from './ItemList';

function ItemListContainer({ greeting }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { categoryId } = useParams();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = categoryId
          ? await getProductsByCategory(categoryId)
          : await getProducts();
        setProducts(response);
      } catch (err) {
        console.error('Error al cargar productos:', err);
        setError('No pudimos cargar el catálogo en este momento. Intentá nuevamente.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  return (
    <section className="item-list-container">
      <h1>{categoryId ? `Categoría: ${categoryId.toUpperCase()}` : greeting}</h1>
      {loading ? (
        <p className="loading-text">Cargando destinos y experiencias...</p>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : (
        <ItemList products={products} />
      )}
    </section>
  );
}

export default ItemListContainer;