
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeContext'
import { motion } from "framer-motion";


const CardLojas = [
  {
    id: 1,
    image: "/imagens/imgcasa01.png",
    title: "esse loja é o 01",
    route: "/",
  },
  {
    id: 2,
    image: "/imagens/imgcasa02.png",
    title: "Casa, acomoda 10 pessoas, 4 Suites, Praia do Forte Noite a partir de R$ 4000",
    route: "/",
  },
  {
    id: 3,
    image: "/imagens/imgcasa03.png",
    title: "Casa com 5 quartos, sala de jogos, Praia do Forte Noite a partir de R$ 4000",
    route: "/",
  },
  {
    id: 4,
    image: "/imagens/imgcasa04.png",
    title: "Casa, acomoda 10 pessoas, 4 Suites, Praia da baleia Noite a partir de R$ 1000",
    route: "/",
  },
  {
    id: 5,
    image: "/imagens/imgcasa05.png",
    title: "suite casal, acomoda 2 pessoas, em frente a praia do Forte Noite a partir de R$ 500",
    route: "/",
  },
  {
    id: 6,
    image: "/imagens/imgcasa06.png",
    title: "Quarto para casal, com bainheira, café da manhã incluso, em frente Praia da costa azul a partir de R$ 350",
    route: "/",
  },


];

export default function CardLoja() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <section className="sectionCardPropriedades">
      <div className="containerCardPropriedades">
        {CardLojas.map((CardLojas) => (
          <motion.div
            key={CardLojas.id}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className='divPropriedadesCard'
          >
            <Link 
              to={CardLojas.route}
              className="linkCardsProPriedades"
            >
              <img
                src={CardLojas.image}
                alt={CardLojas.title}
                className="imgPropriedadesCard"
              />

              <div className="">
                <h3 className="divtext">
                <img src="/imagens/imgLocation.png" className='imgPaginasCard' alt=""/>
                  {CardLojas.title}
                </h3>

              </div>

            </Link>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
