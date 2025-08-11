import React from 'react';
import './ProductCard.scss';
import {productData} from "../../data";
import Select from "react-select";
import { useState } from "react";

// import { Parallax } from 'react-scroll-parallax';
// import { motion } from 'framer-motion';

const ProductCard = () => {
  const [selectedOptions, setSelectedOptions] = useState({});

  const handleChange = (productId, option) => {
    setSelectedOptions(prev => ({
      ...prev,
      [productId]: option
    }));
  };

  return (
    <div className="mainContaier">
      {
        productData.map(({productId, name, description, price, imageSrc, variants, inStock }) => {
          
          const options = variants.map(v => ({ value: v, label: v }));
          function changeOption(option) {
            handleChange (productId, option);
          }

          return (
            <div key={productId} className="box">
              <div className="card">
                {inStock !==true ? <span className="note">Out of Stock</span> : null}
                <div className="goods">
                  <a className="image-link" href="https://bitbucket.org/dredsoft-labs/ecommerce/src/main/" target="_blank" rel="noreferrer">
                    <img src={imageSrc} alt="T-shirt" />
                  </a>
                  <div className="desc">
                    <span className="price">&#36; {price}</span>
                    <a className="title-link" href="https://bitbucket.org/dredsoft-labs/ecommerce/src/main/" target="_blank" rel="noreferrer">
                      <h2 className="title">{name}</h2>
                    </a>
                  </div>
                </div>
                <div className="action">
                  <div className="select">
                    <Select
                      options={options}
                      value={selectedOptions[productId] || null}
                      onChange = {changeOption}
                      isSearchable={true}
                    />
                  </div>
                  <button 
                    className={`btn ${
                      inStock === false ? "btn-disabled" : ""
                    }`}
                    type={`${
                      inStock === false ? "disabled" : "button"
                    }`}
                  >
                    <span className="btn-image"></span>
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          )
        })
      }
    </div>
    
  )
}



// const ProductCard = ({ product }) => {
//   const inStock = product.available;

//   return (
//     <Parallax speed={-10}>
//       <motion.div
//         className="product-card"
//         whileHover={{ scale: 1.05, rotate: 1 }}
//       >
//         <img src={product.image} alt={product.name} className="product-image" />
//         <h3 className="product-name">{product.name}</h3>
//         <p className="product-price">${product.price.toFixed(2)}</p>
//         {product.variants?.length > 0 ? (
//           <select className="variant-select">
//             {product.variants.map(v => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         ) : (
//           <span className="variant-label">Default</span>
//         )}
//         {inStock ? (
//           <button className="add-cart">Add to Cart</button>
//         ) : (
//           <button className="out-stock" disabled>Out of Stock</button>
//         )}
//       </motion.div>
//     </Parallax>
//   );
// };

export default ProductCard;
 