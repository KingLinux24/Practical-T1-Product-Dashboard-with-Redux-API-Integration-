import Timer from './Timer';
import ProductDashboard from './ProductDashboard'; // Import it!
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>My Project Dashboard</h1>
      
      <section>
        <h2>Assignment A3: Timer</h2>
        <Timer />
      </section>

      <hr />

      <section>
        <h2>Practical T1: Product Dashboard</h2>
        <ProductDashboard />
      </section>
    </div>
  );
}

export default App;