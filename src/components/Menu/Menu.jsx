import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeContext'
import { motion } from "framer-motion";


const paginas = [
  {
    id: 1,
    title: "Page Inicial",
    image: "/imagens/home.gif",
    route: "/",
  },
  {
    id: 2,
    title: "Casas",
    image: "/imagens/homeVenda.gif",
    route: "/casas",
  },
  {
    id: 3,
    title: "Terrenos",
    image: "/imagens/street-view.gif",
    route: "/terrenos",
  },
  {
    id: 4,
    title: "Galpões",
    image: "/imagens/bank.gif",
    route: "/galpoes",
  },
  {
    id: 5,
    title: "Lojas",
    image: "/imagens/store.gif",
    route: "/lojas",
  },


];

export default function PaginasCard() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <section className="">
      <div className="menu">
        {paginas.map((pagina) => (
          <motion.div
            key={pagina.id}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <Link
              to={pagina.route}
              className="linkPaginasCard textPaginasCard"
            >
              <img
                src={pagina.image}
                alt={pagina.title}
                className="imgPaginasCard"
              />

              <div className="">
                <h3 className="subTitleH3">
                  {pagina.title}
                </h3>

              </div>
            </Link>
          </motion.div>
        ))}
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </div>

    </section>
  );
}