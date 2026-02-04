import Card from '../../pages/Lojas/CardsLoja'
import usePageTitle from '../../hooks/usePageTitle'

export default function Lojas() {
  usePageTitle('Lojas')

  return (
    <main className="container">
      <Card
        title="Casa Moderna"
        description="3 quartos, suíte e garagem"
        link="/"
      />
    </main>
  )
}
