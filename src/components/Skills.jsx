import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import meter1 from "../assets/img/meter1.svg";
import meter2 from "../assets/img/meter2.svg";
import meter3 from "../assets/img/meter3.svg";
import meter4 from "../assets/img/meter3.svg";
import colorSharp from "../assets/img/color-sharp.png";

export const Skills = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: "ltr",
  });

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi],
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi],
  );

  return (
    <section className="skill" id="skills">
      <div className="row">
        <div className="col-12">
          <div className="skill-bx">
            <h2>تخصص‌ها و مهارت‌ها</h2>{" "}
            <p>
              مجموعه‌ای از مهارت‌های فنی و طراحی که در پروژه‌های مختلف برای
              توسعه وب‌سایت‌ها و اپلیکیشن‌های مدرن از آن‌ها استفاده می‌کنم.
            </p>
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                className="embla"
                ref={emblaRef}
                style={{
                  overflow: "hidden",
                  width: "100%",
                  direction: "ltr",
                }}
              >
                <div className="embla__container" style={{ display: "flex" }}>
                  {[
                    { img: meter1, title: "React.js" },
                    { img: meter2, title: "Django" },
                    { img: meter3, title: "UI/UX Design" },
                    { img: meter4, title: "REST API" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="item embla__slide"
                      style={{
                        flex: "0 0 33.33%",
                        padding: "0 15px",
                        textAlign: "center",
                      }}
                    >
                      <img
                        src={item.img}
                        alt="Image"
                        style={{
                          width: "150px",
                          height: "150px",
                          objectFit: "contain",
                          margin: "0 auto 15px auto",
                          display: "block",
                        }}
                      />
                      <h5>{item.title}</h5>
                    </div>
                  ))}
                </div>
              </div>

              {/* دکمه راست (بعدی) */}
              <button
                onClick={scrollPrev}
                style={{
                  position: "absolute",
                  left: "0",
                  zIndex: 1,
                  background: "transparent",
                  border: "none",
                  color: "#fff",
                  fontSize: "40px",
                  cursor: "pointer",
                  lineHeight: 1,
                }}
              >
                &#8250;
              </button>
              {/* دکمه چپ (قبلی) */}
              <button
                onClick={scrollNext}
                style={{
                  position: "absolute",
                  right: "0",
                  zIndex: 1,
                  background: "transparent",
                  border: "none",
                  color: "#fff",
                  fontSize: "40px",
                  cursor: "pointer",
                  lineHeight: 1,
                }}
              >
                &#8249;
              </button>
            </div>
          </div>
        </div>
      </div>
      <img className="background-image-left" src={colorSharp} alt="Image" />
    </section>
  );
};
