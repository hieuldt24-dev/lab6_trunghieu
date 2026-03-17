import React from 'react';
import { Container, Carousel } from 'react-bootstrap';

function HomePage() {
  return (
    <div>
      <Container className="mt-4">
        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100 mx-auto"
              src="/img/bia1.jpg"
              alt="Slide 1"
              style={{
                height: '400px',
                objectFit: 'cover',
                borderRadius: '5px',
              }}
            />
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100 mx-auto"
              src="/img/bia2.jpg"
              alt="Slide 2"
              style={{
                height: '400px',
                objectFit: 'cover',
                borderRadius: '5px'
              }}
            />
          </Carousel.Item>
        </Carousel>
      </Container>
    </div>
  );
}

export default HomePage;