import { fetchProducts } from '../state/productSlice';
import { useEffect } from 'react';
import './productList.css'
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../state/cartSlice'
import { setSearchQuery } from "../state/productSlice"

function ProductList() {

  const { items: products, status, searchQuery } = useSelector(state => state.products);
  const dispatch = useDispatch();
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);
  if (status === 'loading') return <div>Loading Products...</div>
  if (status === 'failed') return <div className="error">
    ❌ Failed to load products! </div>

  const filterProducts = products.filter(product => product.title.toLowerCase().includes(searchQuery.toLowerCase()))
  return (
    <>
      <div className="">
        <input type="text" name=""
          id="" placeholder='search'
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
      </div>
      <div className="product-list">
        {
          filterProducts.slice(0, 20).map((product) =>
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.title} />
              <h2>{product.title.length > 20 ? `${product.title.slice(0, 20)}...` : product.title}</h2>
              <p>Price:  ₹ {product.price}</p>
              <button className='btn' onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
            </div>)
        }
      </div>
    </>
  )
}

export default ProductList
