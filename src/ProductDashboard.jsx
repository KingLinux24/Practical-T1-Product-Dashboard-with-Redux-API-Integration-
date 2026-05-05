import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from './productSlice';

function ProductDashboard() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'loading') return <p>Loading products...</p>;
  if (status === 'failed') return <p>Error loading data.</p>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
      {items.map((product) => (
        <div key={product.id} style={{ border: '1px solid #444', padding: '10px', borderRadius: '8px' }}>
          <img src={product.image} alt={product.title} style={{ width: '100%', height: '150px', objectFit: 'contain' }} />
          <h3 style={{ fontSize: '1rem' }}>{product.title.substring(0, 30)}...</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductDashboard;