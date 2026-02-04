import React from "react";
import Slider from "react-slick";

const BannerCarousel = () => {
  const settings = {
    dots: true, // Adiciona indicadores (bolinhas) de navegação
    infinite: true, // Loop infinito
    speed: 500, // Velocidade da transição
    slidesToShow: 1, // Mostra um slide por vez
    slidesToScroll: 1, // Rola um slide por vez
    autoplay: true, // Reprodução automática
    autoplaySpeed: 3000, // Intervalo de 3 segundos
    
  };

  return (
    <div className="carousel-container">
      <Slider className="SliderCarrousel" {...settings}>
        <div>
          <img className="imgBannerCarrousel" src="/imagens/imgCasaPraia3.png" alt="Banner 1"  />
          {/* Você pode adicionar texto ou outros elementos aqui */}
        </div>
        <div>
          <img className="imgBannerCarrousel" src="/imagens/imgCasaPraia2.png" alt="Banner 2"   />
        </div>
        <div>
          <img className="imgBannerCarrousel" src="/imagens/imgCasaPraia1.png" alt="Banner 3"  />
        </div>
      </Slider>
    </div>
  );
};

export default BannerCarousel;
