import Image from "next/image";
import React from "react";

const LogoOne = () => (
  <Image
    src="/BeyazLogo.png" // public içindeki dosyaya root üzerinden eriş
    alt="Logo"
    width={210}
    height={50}
    className="w-28  h-auto"
  />
);

export default LogoOne;
