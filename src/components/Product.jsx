import { useDispatch, useSelector } from "react-redux";
import { addItem, clearItem, removeItem } from "../redux/Slice";
import { useEffect } from "react";
import { fetchProduct } from "../redux/ProductsSlice"

export default function ProductCard() {

  const dispatch = useDispatch();
  const cartSelector = useSelector((state) => state.cart.items);

  useEffect(() => {
    dispatch(fetchProduct())
  }, [])

  const productSelector = useSelector((state) => state.products.items.products);

  return (
    <div className="product-grid">
      {
        productSelector && productSelector.map((item) => (
          <div className="product-card" key={item.id}>
            <div className="img-box">
              <span className="tag">NEW</span>

              <img
                src={item.thumbnail}
                alt={item.title}
              />
            </div>

            <div className="content">
              <h3>{item.title}</h3>

              <div className="price-box">
                <span className="price">₹{item.price}</span>
                <span className="old-price">₹{item.price * item.discountPercentage}</span>
              </div>
              {/* <button onClick={() => dispatch(addItem(item))}>Add To Cart</button> */}

              {
                cartSelector.length > 0 && cartSelector?.find(product => product.id === item.id) ? <button className="btn-remove" onClick={() => dispatch(removeItem(item))}>Remove From Cart</button> : <button onClick={() => dispatch(addItem(item))}>Add To Cart</button>
              }

              {/* {
                cartSelector > 0 && (
                  <div>
                    <button onClick={() => dispatch(removeItem(1))}>Remove From Cart</button>
                    <button onClick={() => dispatch(clearItem())}>Clear Cart</button>
                  </div>
                )
              } */}
            </div>
          </div>
        ))
      }
    </div>
  );
}