import { createContext, useReducer, useEffect } from 'react';
import { FoodReducer, initState } from "../reducer/FoodReducer";
import { fetchFood } from "../services/FoodApi";

export const FoodContext = createContext();

const FoodContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(FoodReducer, initState);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchFood();

        dispatch({
          type: "SET_DATA",
          payload: data.store   // 🔥 đúng với JSON của bạn
        });

      } catch (error) {
        dispatch({
          type: "FETCH_ERROR",
          payload: error.message
        });
      }
    };

    getData();
  }, []);

  return (
    <FoodContext.Provider value={{ state, dispatch }}>
      {children}
    </FoodContext.Provider>
  );
};

export default FoodContextProvider;