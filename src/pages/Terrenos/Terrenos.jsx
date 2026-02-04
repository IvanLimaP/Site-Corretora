import Card from '../../pages/Terrenos/CardsTerreno'
import usePageTitle from '../../hooks/usePageTitle'

export default function Terrenos() {
  usePageTitle('Terrenos')

  return (
    <main className="container">
      <Card />
    </main>
  )
}
