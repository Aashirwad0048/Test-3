import React, { useEffect, useState } from "react";

function UserSearch(){
    const [search, setSearch] = useState('')
    const [filteredProducts, setFilteredProducts] = useState([]);
    const products = [
        {name:"laptop", value:50000},
        {name:"tablet", value:15000},
        {name:"mobile", value:20000},
        {name:"keyboard", value:1000},
        {name:"mouse", value:500},
    ]
      useEffect(() => {
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredProducts(filtered);
  }, [search]);
    return(
        <>
        <h1>Product Search</h1>
        <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)}/>
          <h4>
            Showing {filteredProducts.length} of {products.length} products
          </h4>

          {filteredProducts.map((item, index) => (
            <p key={index}>
              {item.name} - ₹{item.value}
            </p>
          ))}
        </>
    )
}
export default UserSearch