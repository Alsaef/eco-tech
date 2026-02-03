import React, { useEffect, useState } from 'react';
import Banner from './Components/Banner';
import Features from './Components/Features';
import axios from 'axios';
import ProductGrid from './Components/ProductGrid';

const App = () => {
  const [products,setProducts]=useState([])
  useEffect(()=>{
    axios.get('./products.json')
    .then(data=>{
      setProducts(data.data)
    })
  },[])
  return (
    <div>
      <Banner></Banner>
      <Features></Features>
<ProductGrid products={products}></ProductGrid>
    </div>
  );
};

export default App;