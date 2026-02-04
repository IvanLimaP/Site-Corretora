import Card from '../../components/Card/Card'
import usePageTitle from '../../hooks/usePageTitle'


export default function Casas() {
  usePageTitle('Casas')

  return (
    <main className="container">
      <Card />
    </main>
  )
}
