export const initState = {
  store: {
    storeName: "",
    location: "",
    products: []
  },
  error: null,
  loading: true
};

export const FoodReducer = (state, action) => {
  switch (action.type) {

    case 'ADD_TO_CART':
      return {
        ...state,
        store: {
          ...state.store,
          products: state.store.products.map((item) =>
            item.id === action.payload.id && item.stock > 0
              ? { ...item, stock: item.stock - 1 }
              : item
          )
        }
      };

    case 'FETCH_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case "SET_DATA":
    return {
        ...state,
        store: action.payload,
        loading: false
    };
    default:
      return state;
  }
};