
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeContext'
import { motion } from "framer-motion";


const CardTerrenos = [
  {
    id: 1,
    image: "/imagens/imgcasa01.png",
    title: "esse terreno é o 01 imagem ilustratival para diferenciar a paginas.",
    description:"essa é uma descrição",
    route: "/",
  },
  {
    id: 2,
    image: "/imagens/imgcasa02.png",
    title: "Casa, acomoda 10 pessoas, 4 Suites, Praia do Forte Noite a partir de R$ 4000",
    description:"essa é uma descrição",
    route: "/",
  },
  {
    id: 3,
    image: "/imagens/imgcasa03.png",
    title: "Casa com 5 quartos, sala de jogos, Praia do Forte Noite a partir de R$ 4000",
    description:"essa é uma descrição",
    route: "/",
  },
  {
    id: 4,
    image: "/imagens/imgcasa04.png",
    title: "Casa, acomoda 10 pessoas, 4 Suites, Praia da baleia Noite a partir de R$ 1000",
    description:"essa é uma descrição",
    route: "/",
  },
  {
    id: 5,
    image: "/imagens/imgcasa05.png",
    title: "suite casal, acomoda 2 pessoas, em frente a praia do Forte Noite a partir de R$ 500",
    description:"essa é uma descrição",
    route: "/",
  },
  {
    id: 6,
    image: "/imagens/imgcasa06.png",
    title: "Quarto para casal, com bainheira, café da manhã incluso, em frente Praia da costa azul a partir de R$ 350",
    description:"essa é uma descrição",
    route: "/",
  },


];

export default function CardTerreno() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <section className="sectionCardPropriedades">
      <div className="containerCardPropriedades">
        {CardTerrenos.map((CardTerrenos) => (
          <motion.div
            key={CardTerrenos.id}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className='divPropriedadesCard'
          >
            <Link
              to={CardTerrenos.route}
              className="linkCardsProPriedades"
            >
              <img
                src={CardTerrenos.image}
                alt={CardTerrenos.title}
                className="imgPropriedadesCard"
              />

              <div className="divtext">
                <h3 className="textH3">
                  {CardTerrenos.title}
                </h3>
                <p className="p-texto-card">
                  <img src="/imagens/imgLocation.png" className='imgtextCard' alt="" />
                  {CardTerrenos.description}
                </p>

              </div>

            </Link>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
