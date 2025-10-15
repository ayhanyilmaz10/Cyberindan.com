// rafce
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import type { House } from "./Houses";

type Props = {
  house: House;
};

// Yeni propları buradan alıyoruz: subtitle, duration
const HouseCard = ({
  house: { id, name, price, images, subtitle, duration },
}: Props) => {
  return (
    <>
      

      <div className="grid gap-4 p-2" key={id}>
        <Splide
          aria-label="Otel görselleri"
          options={{
            rewind: true,
            gap: "1rem",
          }}
        >
          {images.map((image) => (
            <SplideSlide key={image}>
              <img
                src={image}
                alt={name}
                className="h-100 w-full object-cover rounded-lg"
              />
            </SplideSlide>
          ))}
        </Splide>

        <div className="grid gap-1">
          <h1 className="px-4 text-2xl font-bold truncate text-white">{name}</h1>
          <span className="px-4 text-base text-white">{subtitle}</span>
          <span className="px-4">
            <span className="font-semibold text-purple-700">{price} {` ${duration}`}</span>
            
          </span>
        </div>
      </div>
    </>
  );
};

export default HouseCard;
