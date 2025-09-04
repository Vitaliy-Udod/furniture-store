import Logo from "./UI/Logo/Logo";

export default function Footer() {
  return (
    <footer className="footer section-block" id="contacts">
      <div className="container">
        <div className="footer__top">
          <Logo />
        </div>
        <div className="footer__bottom">
          <div className="footer__bottom-col">
            <h5 className="footer__col-name">Follow us</h5>
            <ul className="footer__list">
              <li className="footer__item">
                <a href="www.facebook.com" className="footer__link">
                  <img
                    src="/facebook.svg"
                    alt="facebook"
                    className="footer__item-icon"
                  />
                  <div className="footer__item-name">Facebook</div>
                </a>
              </li>
              <li className="footer__item">
                <a href="www.instagram.com" className="footer__link">
                  <img
                    src="/instagram.svg"
                    alt="instagram"
                    className="footer__item-icon"
                  />
                  <div className="footer__item-name">Instagram</div>
                </a>
              </li>
              <li className="footer__item">
                <a href="www.youtube.com" className="footer__link">
                  <img
                    src="/youtube.svg"
                    alt="telegram"
                    className="footer__item-icon"
                  />
                  <div className="footer__item-name">Youtube</div>
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__bottom-col">
            <h5 className="footer__col-name">Contacts</h5>
            <ul className="footer__list">
              <li className="footer__item">
                <a href="tel: 3213213221 " className="footer__link">
                  (321) 321-32-21
                </a>
              </li>
              <li className="footer__item">
                <a
                  href="mailto: furniture_line@gmail.com"
                  className="footer__link"
                >
                  furniture_line@gmail.com
                </a>
              </li>
              <li className="footer__item">Kyiv Shevchenka 1</li>
            </ul>
          </div>
        </div>
        <div className="footer__copy">All rights reserved &copy;</div>
      </div>
    </footer>
  );
}
