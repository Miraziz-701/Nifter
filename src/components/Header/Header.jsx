import "./Header.css";

import logo from "../../assets/images/logo.svg";

function Header() {
  // let userName = "Miraziz";

  // return <div className="header">🚪 {userName}</div>

  return (
    <header className="header">
      <div className="container">
        <main className="header__wrapper">
          <ul className="header__list">
            <li className="header__item">
              <div className="header__logos">
                <img src={logo} alt="" className="header__logo" />
                <h2 className="header__title">Nifter</h2>
              </div>
            </li>
            <li className="header__item">
              <ul className="header__links">
                <li className="header__link">Home</li>
                <li className="header__link">Market</li>
                <li className="header__link">Discover</li>
                <li className="header__link">Commonity</li>
                <li className="header__link">Wallet</li>
              </ul>
            </li>
            <li className="header__item">
              <div className="header__btns">
                <div className="header__box">
                  <i class="bi bi-search"></i>
                  <input
                    type="text"
                    className="header__search"
                    placeholder="Search"
                  />
                </div>
                <button className="header__btn">Explor</button>
              </div>
            </li>
          </ul>
        </main>
      </div>
    </header>
  );
}

export default Header;
