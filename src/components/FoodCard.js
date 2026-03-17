import { Card, Button } from 'react-bootstrap';

const FoodCard = ({ item, dispatch }) => {
  return (
    <Card className="shadow-sm">
      
      <Card.Img
        variant="top"
        src={item.img}
        style={{ height: '250px', objectFit: 'cover' }}
      />

      <Card.Body className="text-center">
        <Card.Title>{item.name}</Card.Title>

        <Card.Text>
          Giá: {item.price.toLocaleString()} VND <br />
          Số lượng: {item.stock}
        </Card.Text>

        <Button
          variant="success"
          className="w-100"
          onClick={() =>
            dispatch({ type: "ADD_TO_CART", payload: item })
          }
          disabled={item.stock === 0}
        >
          {item.stock === 0 ? "Hết hàng" : "Mua ngay"}
        </Button>
      </Card.Body>

    </Card>
  );
};

export default FoodCard;