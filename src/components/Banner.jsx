import { useState, useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import headerImg from "../assets/img/header-img.svg";
import { ArrowLeftCircle, ArrowRightCircle } from "react-bootstrap-icons";
import "animate.css";
import { useInView } from "react-intersection-observer";

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  const [index, setIndex] = useState(1);
  const toRotate = ["طراح وب‌سایت", "توسعه‌دهنده فول‌استک", "طراح رابط کاربری"];
  const period = 2000;

  const { ref: ref1, inView: inView1 } = useInView({ triggerOnce: true });
  const { ref: ref2, inView: inView2 } = useInView({ triggerOnce: true });

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);
    return () => clearInterval(ticker);
  }, [text]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta((prevDelta) => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setIndex((prevIndex) => prevIndex - 1);
      setDelta(period);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setIndex(1);
      setDelta(500);
    } else {
      setIndex((prevIndex) => prevIndex + 1);
    }
  };

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <div
              ref={ref1}
              className={inView1 ? "animate__animated animate__fadeIn" : ""}
            >
              <span className="tagline">
                Full Stack Developer & UI Designer
              </span>

              <h1>سلام، من رضا هستم</h1>

              <h2 className="hero-role">
                <span className="txt-rotate">
                  <span className="wrap">{text}</span>
                </span>
              </h2>

              <p>
                متخصص در طراحی و توسعه وب‌سایت‌های مدرن با تمرکز بر تجربه
                کاربری، عملکرد بالا و رابط‌های کاربری جذاب.
              </p>
              <button onClick={() => console.log("connect")}>
                شروع همکاری
                <ArrowLeftCircle size={25} />
              </button>
            </div>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <div
              ref={ref2}
              className={inView2 ? "animate__animated animate__zoomIn" : ""}
            >
              <img src={headerImg} alt="Header Img" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
