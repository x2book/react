import './App.css'

function Product({ name, price, isSoldOut, isFreeShipping }) {
  return (
    <div className="product_card">
      <h2>{name}</h2>
      <p>{price}원</p>
      {isFreeShipping && <span className="product_tag">무료배송</span>}
      <button disabled={isSoldOut}>{isSoldOut ? '품절' : '구매하기'}</button>
    </div>
  )
}

export default function App() {
  return (
    <div className="product_list">
      <Product name="키보드" price={39000} isSoldOut={false} isFreeShipping={true} />
      <Product name="마우스" price={19000} isSoldOut={true} isFreeShipping={false} />
    </div>
  )
}
