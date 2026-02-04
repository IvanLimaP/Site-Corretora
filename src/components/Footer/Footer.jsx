

//ASSETS
import FacebookIcon from '/imagens/fb.svg'
import TwitterIcon from '/imagens/Twitter.svg'
import LinkedingIcon from '/imagens/Linkedin.svg'
import InstagramIcon from '/imagens/insta.svg'

export default function Footer() {
    return (
        <footer className="footer">
             <div className="divFooterIcons">
                            <a href="https://google.com" target='_blank'>
                                <img src={FacebookIcon} alt="" />
                            </a>
                            <a href="https://google.com" target='_blank'>
                                <img src={TwitterIcon} alt="" />
                            </a>
                            <a href="https://google.com" target='_blank'>
                                <img src={LinkedingIcon} alt="" />
                            </a>
                            <a href="https://google.com" target='_blank'>
                                <img src={InstagramIcon} alt="" />
                            </a>
                        </div>
            <p>Copyright © 2026 Thamara Peres Corretora — Desenvolvido por Ivan Lima</p>
        </footer>
    )
}