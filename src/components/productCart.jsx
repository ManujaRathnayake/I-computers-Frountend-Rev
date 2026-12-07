export default function ProductCart(props) {
  return (
    <div className="product-cart">
      <h2>{props.name}</h2>
      <p>{props.description}</p>
      <p>Price: {props.price}</p>
    </div>
  )
} 