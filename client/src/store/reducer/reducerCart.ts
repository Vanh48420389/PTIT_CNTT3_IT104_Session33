import type { Product } from '../../interface/interface';
import { data } from '../../components/ProductList';

const initialState: Product[] = [
  {
    id: 4,
    name: 'cake',
    price: 60,
    quantity: 15,
  },
  {
    id: 2,
    name: 'hamburger',
    price: 20,
    quantity: 10,
  },
];
interface Action {
  type: string;
  payload: any;
}
export const reducerCart = (state = initialState, action: Action) => {
  switch (action.type) {
    // định nghĩa case "ADD"
    /**
     * check xem giỏ hàng đã có sản phẩm thêm vào chưa dựa id
     * nếu tồn tại thì cộng + quantity
     * nếu không thì tạo {} mới
     * return về state sau khi đã thay đổi
     */
    case 'ADD': {
      console.log('payload = ', action.payload);
      const newState = [...state];
      // kiểm tra xem sản phẩm có tồn tại hay không
      const cartItem = newState.find((e) => e.id === action.payload.id);
      // có thì phải thay đối quantity
      const safeQuantity = Math.max(

        typeof action.payload.quantity === "number"
          ? action.payload.quantity
          : Number(action.payload.quantity) || 0, 1
      );
      if (cartItem) {
        cartItem.quantity += action.payload.quantity;
      } else {
        // tìm sản phẩm thông qua id
        const product = data.find((e) => e.id === action.payload.id);
        if (product) {
          const newCartItem: Product = {
            id: product.id,
            name: product.name ?? '',
            price: product.price ?? 0,
            quantity: safeQuantity,
            
          };
          newState.push(newCartItem);
        }
      }
      // không thì tạo {}
      console.log(newState);

      return newState;
    }
    case "UPDATE": {
      const newState = state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity:Math.max(action.payload.quantity, 1)}
          : item
      );
      return newState;
    }

    case "DELETE": {
      const newState = state.filter((item) => item.id !== action.payload.id);
      return newState;
    }

    default:
      return state;
  }
};