import bg from "../../assets/images/face.svg";
import "./Hero.css"

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="section__wrapper">
          <ul className="section__list">
            <li className="section__item">
                <div className="section__box">
                    <h2 className="section__title">
                        Discover, collect and sell dope NFTs
                    </h2>
                    <p className="section__desc">
                        The wold largest digital marketplace for crypto collectibles and
                        non-fungible tokens (NFTs)
                    </p>
                    <div className="section__btns">
                        <button className="section__exp">Explore</button>
                        <button className="section__create">Create</button>
                    </div>
                </div>
            </li>
            <li className="section__item">
              <img src={bg} alt="" className="section__bg" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero