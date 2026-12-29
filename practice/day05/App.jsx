// 실습 5: 조건에 따라 다르게 보여 주기
import './App.css'

function Product({ name, price, isSoldOut, isFreeShipping }) {
  return (
    <div className="product_card">
      <h2>{name}</h2>
      <p>{price}원</p>

      {/* 할 일 1. isFreeShipping이 true일 때만 <span className="product_tag">무료배송</span> 보여 주기 (&&) */}

      {/* 할 일 2. isSoldOut이면 "품절", 아니면 "구매하기" 보여 주기 (? :) */}
      <button>구매하기</button>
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

// 할 일 3. 품절일 때는 버튼이 눌리지 않게 하기 (힌트: <button disabled={조건}>)
