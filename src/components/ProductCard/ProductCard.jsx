import React from 'react';
import Select from "react-select";


// import { Parallax } from 'react-scroll-parallax';
// import { motion } from 'framer-motion';

const ProductCard = (
  {
    product,
    options,
    selectedOptions,
    onChange,
  }
) => {

  const cardButtonClassname = (
    `btn ${product.inStock === false ? "btn-disabled" : ""}`
  )

  const cardButtonType = (
    `${product.inStock === false ? "disabled" : "button"}`
  )

  return (
    <div key={product.productId} className="box">
      <div className="card">
        {product.inStock !==true ? <span className="note">Out of Stock</span> : null}
        <div className="goods">
          <a className="image-link" href="https://bitbucket.org/dredsoft-labs/ecommerce/src/main/" target="_blank" rel="noreferrer">
            <img src={product.imageSrc} alt="T-shirt" />
          </a>
          <div className="desc">
            <span className="price">&#36; {product.price}</span>
            <a className="title-link" href="https://bitbucket.org/dredsoft-labs/ecommerce/src/main/" target="_blank" rel="noreferrer">
              <h2 className="title">{product.productName}</h2>
            </a>
          </div>
        </div>
        <div className="action">
          <div className="select">
            <Select
              options={options}
              value={selectedOptions[product.productId] || null}
              onChange = {onChange}
              isSearchable={true}
            />
          </div>
          <button 
            className={cardButtonClassname}
            type={cardButtonType}
          >
            <span className="btn-image"></span>
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard;
 