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
      <div style={{ color: '#ff4d4d', textAlign: 'center', padding: '20px', border: '1px solid #ff4d4d', borderRadius: '8px', background: 'rgba(255, 77, 77, 0.1)' }}>
        <p>Oops! Failed to load products. Check your internet or API endpoint.</p>
        <button 
          onClick={() => dispatch(fetchProducts())}
          style={{ padding: '10px 20px', marginTop: '10px', cursor: 'pointer', background: '#ff4d4d', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Try Again
        </button>
      </div>
    );
  }

  // 6. Logic for filtering products based on search input
  const filteredItems = items?.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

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
            border: '1px solid rgba(255, 255, 255, 0.2)', 
            background: 'rgba(0, 0, 0, 0.4)', 
            color: '#fff',
            fontSize: '1rem',
            outline: 'none',
            backdropFilter: 'blur(5px)'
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
          // Added className="card" right here to trigger the CSS hover effect
          <div key={product.id} className="card" style={{ 
            border: '1px solid rgba(255,255,255,0.1)', 
            padding: '15px', 
            borderRadius: '12px', 
            background: 'rgba(30, 30, 30, 0.8)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div style={{ background: '#fff', borderRadius: '8px', padding: '10px' }}>
              <img 
                src={product.image} 
                alt={product.title} 
                style={{ width: '100%', height: '160px', objectFit: 'contain' }} 
              />
            </div>
            
            <h3 style={{ fontSize: '0.95rem', margin: '15px 0 10px', height: '40px', overflow: 'hidden', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
              {product.title}
            </h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold', color: '#4caf50', fontSize: '1.2rem', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                ${product.price}
              </span>
              <span style={{ fontSize: '0.8rem', color: '#ccc', textTransform: 'capitalize' }}>
                {product.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {filteredItems.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: '40px', color: '#ccc' }}>
          <p>No products match your search "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
}

export default ProductDashboard;