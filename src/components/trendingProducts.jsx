export default function TrendingProducts() {
  const products = [
    { name: 'Macbook Pro', price: '$1,299.99', description: 'The ultimate MacBook Pro.' },
    { name: 'iPhone 13', price: '$799.99', description: 'The latest iPhone with advanced features.' },
    { name: 'Apple Watch Series 7', price: '$399.99', description: 'The most advanced Apple Watch yet.' },
  ];

  return (
    <div className="trending-products">
      <h2>Trending Products</h2>
      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCart key={index} name={product.name} price={product.price} description={product.description} />
        ))}
      </div>
    </div>
  );
}