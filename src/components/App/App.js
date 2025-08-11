
import '../../styles/styles.scss';
import '../ProductCard/ProductCard.scss';
import ProductCard from "../ProductCard/ProductCard";
import { productData } from '../../data';
import { useState } from "react";

const App = () => {

  const [selectedOptions, setSelectedOptions] = useState({});

  const handleChangeOption = (productId, option) => {
    setSelectedOptions(prev => ({
      ...prev,
      [productId]: option
    }));
  };


  return (
    <div className="app">
      <h1 className="top-title">React Ecommerce</h1>
      <div className="product-list">
        {
          productData.map((product) => {

            const options = product.variants.map(v => ({ value: v, label: v }));

            function changeOption(option) {
            handleChangeOption (product.productId, option);
  }
            return (
              <ProductCard 
                key={product.productId}
                product={product}
                options={options}
                selectedOptions={selectedOptions}
                onChange={changeOption}
              />
            )
          })
        }
      </div>
    </div>
  );
};

export default App;
