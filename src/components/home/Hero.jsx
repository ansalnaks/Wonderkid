import { motion, useReducedMotion } from "framer-motion";
import { FaPlay, FaGamepad, FaStar, FaRegHeart, FaChevronRight, FaPuzzlePiece } from "react-icons/fa";
import "../../styles/hero.css";

// Put your cropped artwork (girl + globe + books + star + rocket, transparent PNG) in /public
const HERO_IMAGE = "/Firefly.png";

const cards = [
  { title: "Alphabets", sub: "Learn ABCs", href: "#alphabets", color: "blue",
    symbol: <span className="sym-aa"><b>A</b><i>a</i></span> },
  { title: "Numbers", sub: "Count & Play", href: "#numbers", color: "orange",
    symbol: <span className="sym-123"><b>1</b><i>2</i><u>3</u></span> },
  { title: "Activities", sub: "Fun for Kids", href: "#activities", color: "green",
    symbol: <FaPuzzlePiece className="sym-puzzle" /> },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const float = (y, d) => (reduce ? {} : { animate: { y: [0, y, 0] }, transition: { duration: d, repeat: Infinity } });

  return (
    <section className="wk-hero" id="home">
      <div className="wk-hero-main">
        {/* LEFT */}
        <div className="wk-hero-content">
          <div className="hero-eyebrow">
            <FaStar /> <span>Learn</span><i>•</i><span>Play</span><i>•</i><span>Grow</span>
          </div>

          <h1>
            <span className="h1-line">Little Minds,</span>
            <span className="h1-line">
              <em>Big</em> <span className="h1-adv">Adventures!
                <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 12 C 60 4, 120 4, 180 9 S 270 14, 297 6" />
                </svg>
              </span>
            </span>
            <svg className="h1-spark" viewBox="0 0 60 60" aria-hidden="true">
              <path d="M8 6 L14 26" /><path d="M32 4 L24 22" /><path d="M54 24 L36 30" />
            </svg>
          </h1>

          <p className="hero-description">
            Discover, explore and learn something wonderful every day. <FaRegHeart className="hero-heart" />
          </p>

          <div className="hero-buttons">
            <a href="#alphabets" className="hero-primary-btn"><FaPlay /> Start Learning</a>
            <a href="#activities" className="hero-secondary-btn"><FaGamepad /> Try a Game</a>
          </div>

          <div className="hero-cards">
            {cards.map((c) => (
              <a key={c.title} href={c.href} className={`mini-card ${c.color}`}>
                <div className="mini-symbol">{c.symbol}</div>
                <strong>{c.title}</strong>
                <span>{c.sub}</span>
                <FaChevronRight className="mini-arrow" />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-art">
          <div className="hero-blob" />
          <motion.span className="hero-deco star-a" {...float(-12, 3)}>★</motion.span>
          <motion.span className="hero-deco star-b" {...float(10, 3.5)}>★</motion.span>
          <motion.span className="hero-deco star-c" {...float(-8, 4)}>★</motion.span>
          <span className="hero-deco cloud" />

          <div className="hero-speech-bubble">
            <p>Hello, little explorer!<br />Welcome to</p>
            <strong>WonderKids!</strong>
            <FaRegHeart className="bubble-heart" />
          </div>

          <motion.img src={HERO_IMAGE} alt="Smiling girl waving beside a globe and a stack of books"
            className="hero-art-image"
            initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }} />
        </div>
      </div>
    </section>
  );
}