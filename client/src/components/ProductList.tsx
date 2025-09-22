import bread from "../images/bread.jpg";
import cake from "../images/Cake.jpg";
import hamburger from "../images/Hamburger.jpg";
import pizza from "../images/pizza.jpg";
import { useDispatch } from "react-redux";
import { useState } from "react";

export const data = [
  {
    id: 1,
    name: "Pizza",
    quantity: 5,
    price: 10,
    description: "Pizza1",
    image: pizza,
  },
  {
    id: 2,
    name: "Hamburger",
    quantity: 5,
    price: 15,
    description: "Hamburger1",
    image: hamburger,
  },
  {
    id: 3,
    name: "Bread",
    quantity: 5,
    price: 20,
    description: "Bread1",
    image: bread,
  },
  {
    id: 4,
    name: "Cake",
    quantity: 5,
    price: 30,
    description: "Cake",
    image: cake,
  },
];

export default function ProductList() {
  const dispatch = useDispatch();

  // state lưu quantity cho từng productId
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  // khi thay đổi input của 1 sản phẩm
  const handleChange = (productId: number, value: string) => {
    const num = parseInt(value);
    setQuantities((prev) => ({
      ...prev,
      [productId]: isNaN(num) || num < 1 ? 1 : num, // luôn >= 1
    }));
  };

  // khi click "Add to cart"
  const handleAddToCart = (productId: number) => {
    const payload = {
      id: productId,
      quantity: quantities[productId] ?? 1, // mặc định 1 nếu chưa nhập
    };

    dispatch({
      type: "ADD",
      payload,
    });
  };

  return (
    <div>
      <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
        <div className="panel panel-primary">
          <div className="panel-heading">
            <h1 className="panel-title">List Products</h1>
          </div>
          <div className="panel-body" id="list-product">
            {data.map((item) => {
              return (
                <div key={item.id}>
                  <div className="media product">
                    <div className="media-left">
                      <a href="#">
                        <img
                          className="media-object"
                          src={item.image}
                          alt={item.name}
                        />
                      </a>
                    </div>
                    <div className="media-body">
                      <h4 className="media-heading">{item.name}</h4>
                      <p>{item.description}</p>
                      <input
                        type="number"
                        min={1}
                        value={quantities[item.id] ?? 1}
                        onChange={(e) =>
                          handleChange(item.id, e.target.value)
                        }
                      />
                      <a
                        onClick={() => handleAddToCart(item.id)}
                        className="price"
                        style={{ cursor: "pointer", marginLeft: "10px" }}
                      >
                        {item.price} USD
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
