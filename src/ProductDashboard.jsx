import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from './productSlice';

function ProductDashboard() {
  const dispatch = useDispatch();
  
  // 1. Get global state from Redux
  const { items, status } = useSelector((state) => state.products);
  
  // 2. Local state for search bar
  const [searchTerm, setSearchTerm] = useState('');

  // 3. Fetch products on initial load
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  // 4. Handle Loading State
  if (status === 'loading') {
    return <div style={{ textAlign: 'center', padding: '50px' }}><h3>Loading Product Dashboard...</h3></div>;
  }

  // 5. Handle Error State
  if (status === 'failed') {
    return (
      <div style={{ color: '#ff4d4d', textAlign: 'center', padding: '20px', border: '1px solid #ff4d4d', borderRadius: '8px' }}>
        <p>Oops! Failed to load products. Check your internet or API endpoint.</p>
        <button 
          onClick={() => dispatch(fetchProducts())}
          style={{ padding: '10px 20px', cursor: 'pointer', background: '#ff4d4d', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Try Again
        </button>
      </div>
    );
  }

  // 6. Logic for filtering products based on search input
  const filteredItems = items.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 7. Final Render
  return (
    <div style={{ padding: '20px' }}>
      {/* Search Input Section */}
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <input
          type="text"
          placeholder="🔍 Search for products (e.g. 'jacket', 'gold')..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ 
            padding: '12px', 
            width: '80%', 
            maxWidth: '500px', 
            borderRadius: '25px', 
            border: '1px solid #555', 
            background: '#2a2a2a', 
            color: '#fff',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
      </div>

      {/* Product Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
        gap: '25px' 
      }}>
        {filteredItems.map((product) => (
          <div key={product.id} style={{ 
            border: '1px solid #444', 
            padding: '15px', 
            borderRadius: '12px', 
            background: '#1e1e1e',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transition: 'transform 0.2s'
          }}>
            <div style={{ background: '#fff', borderRadius: '8px', padding: '10px' }}>
              <img 
                src={product.image} 
                alt={product.title} 
                style={{ width: '100%', height: '160px', objectFit: 'contain' }} 
              />
            </div>
            
            <h3 style={{ fontSize: '0.95rem', margin: '15px 0 10px', height: '40px', overflow: 'hidden' }}>
              {product.title}
            </h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold', color: '#4caf50', fontSize: '1.2rem' }}>
                ${product.price}
              </span>
              <span style={{ fontSize: '0.8rem', color: '#aaa', textTransform: 'capitalize' }}>
                {product.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {filteredItems.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: '40px', color: '#888' }}>
          <p>No products match your search "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
}

export default ProductDashboard;