import { useContext } from 'react';
import { FoodContext } from "../context/FoodContext";
import { Container, Row, Col } from 'react-bootstrap';
import FoodCard from "./FoodCard"; // 🔥 import

const FoodManagement = () => {
  const { state, dispatch } = useContext(FoodContext);

  if (state.loading) {
    return <p>Loading...</p>;
  }

  return (
    <Container className="mt-5">
      <h2 className="mb-4">Our Menu</h2>

      <Row>
        {state.store.products.map((item) => (
          <Col md={4} key={item.id} className="mb-4">
            <FoodCard item={item} dispatch={dispatch} /> {/* 🔥 dùng component */}
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default FoodManagement;