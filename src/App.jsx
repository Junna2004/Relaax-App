
import Header from "./components/Header";
import BillingForm from "./components/BillingForm";
import OrderSummary from "./components/OrderSummery";
import "./App.css";

function App() {
  return (
    <div className="app">

      <div className="container">

        <Header />

        <div className="main-content">
          <BillingForm />
          <OrderSummary />
        </div>

      </div>

    </div>
  );
}

export default App;