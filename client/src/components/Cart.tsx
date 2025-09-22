import type { Product } from "../interface/interface";
import { useSelector, useDispatch } from "react-redux";
import React from "react";

export default function Cart() {
  const result = useSelector((data: any) => {
    console.log("data", data);
    return data.cart;
  });

  const dispatch = useDispatch();

  // Tạo state tạm để lưu số lượng từng sản phẩm
  const [tempQuantities, setTempQuantities] = React.useState<{
    [key: number]: number;
  }>({});

  return (
    <div>
      <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
        <div className="panel panel-danger">
          <div className="panel-heading">
            <h1 className="panel-title">Your Cart</h1>
          </div>
          <div className="panel-body">
            <table className="table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody id="my-cart-body">
                {result.map((item: Product, index: number) => {
                  const quantity = tempQuantities[item.id] ?? item.quantity;

                  return (
                    <tr key={item.id}>
                      <th scope="row">{index + 1}</th>
                      <td>{item.name}</td>
                      <td>{item.price} USD</td>
                      <td>
                        <input
                          name={`cart-item-quantity-${item.id}`}
                          type="number"
                          min={1} // ngăn nhập nhỏ hơn 1
                          value={quantity}
                          onChange={(e) => {
                            const value = parseInt(e.target.value);
                            setTempQuantities({
                              ...tempQuantities,
                              [item.id]:
                                isNaN(value) || value < 1 ? 1 : value, // luôn ≥ 1
                            });
                          }}
                        />
                      </td>
                      <td>
                        <a
                          className="label label-info update-cart-item"
                          onClick={() =>
                            dispatch({
                              type: "UPDATE",
                              payload: {
                                id: item.id,
                                quantity: quantity < 1 ? 1 : quantity, // check thêm khi Update
                              },
                            })
                          }
                        >
                          Update
                        </a>
                        <a
                          className="label label-danger delete-cart-item"
                          onClick={() =>
                            dispatch({
                              type: "DELETE",
                              payload: { id: item.id },
                            })
                          }
                        >
                          Delete
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot id="my-cart-footer">
                <tr>
                  <td colSpan={4}>
                    There are <b>{result.length}</b> items in your shopping cart.
                  </td>
                  <td colSpan={2} className="total-price text-left">
                    {result
                      .reduce((total: number, curr: Product) => {
                        return total + curr.price * curr.quantity;
                      }, 0)
                      .toLocaleString()}{" "}
                    USD
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
        <div className="alert alert-success" role="alert" id="mnotification">
          Add to cart successfully
        </div>
      </div>
    </div>
  );
}
