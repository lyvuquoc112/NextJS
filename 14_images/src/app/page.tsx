import React from "react";
import NatureImage from "../../public/red-capped-mushroom.jpg";
import Image from "next/image";

const Home = () => {
  return (
    <div>
      <Image src={NatureImage} alt="Nature" />
      <Image
        width={1200}
        height={1200}
        alt="2"
        src="https://tse1.mm.bing.net/th/id/OIP.iFIOjBXJ3apa2QKjWNBzbgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
      />
    </div>
  );
};

export default Home;
