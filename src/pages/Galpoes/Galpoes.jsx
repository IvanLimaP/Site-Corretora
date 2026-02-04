import Card from '../../pages/Galpoes/CardsGalpoes'
import usePageTitle from '../../hooks/usePageTitle'

export default function Gapoes() {
  usePageTitle('Galpões')

  return (
    <main className="container">
      <Card />
    </main>
  )
}
