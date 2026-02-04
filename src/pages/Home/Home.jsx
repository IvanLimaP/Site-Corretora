import usePageTitle from '../../hooks/usePageTitle'
import BannerCarousel from '../../components/BannerCarrousel/BannerCarrousel'
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";



export default function Home() {
  usePageTitle('Página Inicial - Thamara Peres')

  return (
    <main className="container">
      <BannerCarousel/>
      <img src="/imagens/diaDoCorretor.png" className="banner" alt="Dia do corretor" />
      <div className="text">
        <h2>Parabéns, corretores de imóveis!</h2>
        <p>
          Profissionais que transformam sonhos em endereços.
        </p>
      </div>
    </main>
  )
}
