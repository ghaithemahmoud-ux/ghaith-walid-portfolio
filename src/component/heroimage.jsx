import { useState } from "react";

function ImageHero() {
  return (
    <>
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center w-64 h-64 rounded-full">
        <img
          src="https://scontent.fadj1-1.fna.fbcdn.net/v/t39.30808-6/452937364_2561475607369941_2674573533244293286_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeEGq1UgXxeSc390NCpFPdRPP8WMjJRmpA8_xYyMlGakD1euABF_tCyvPvTJazjwRFDX0K8ktTbEBK1-7y1JFWrH&_nc_ohc=atVKCdOQaZkQ7kNvwGtbRSm&_nc_oc=Adqw1pV6OCAmZSomoaWjMpsp5QM0W_XbF3qashm9T-rwVTdfJBsT0yhFHBg4qUxJUwU&_nc_zt=23&_nc_ht=scontent.fadj1-1.fna&_nc_gid=_A99W2pf_RBBUSDJ0NqBkA&_nc_ss=7b2a8&oh=00_Af4t1UF0mKslad0mc_kwUY93_-m7KkNHj1fe-aeHSQfdXg&oe=6A018A91"
          alt="Hero"
          className="w-full h-full object-cover rounded-full p-1"
        />
      </div>
    </>
  );
}

export default ImageHero;
