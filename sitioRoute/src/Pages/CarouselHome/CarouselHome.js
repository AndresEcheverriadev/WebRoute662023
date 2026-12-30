import React from "react";
import Carousel from "react-bootstrap/Carousel";
import Banner1 from "../HomePage/Banner1";
import Banner2 from "../HomePage/Banner2";
import Banner3 from "../HomePage/Banner3";
// import Banner4 from "../HomePage/Banner4";
import "./CarouselHome.css";

function CarouselHome() {
  return (
    <Carousel>
      {/* <Carousel.Item>
        <Banner1 />
      </Carousel.Item> */}
      <Carousel.Item>
        <Banner2 />
      </Carousel.Item>
      <Carousel.Item>
        <Banner3 />
      </Carousel.Item>
      {/* <Carousel.Item>
        <Banner4 />
      </Carousel.Item> */}
    </Carousel>
  );
}

export default CarouselHome;
