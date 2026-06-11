import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/project-img1.png";
import projImg2 from "../assets/img/project-img2.png";
import projImg3 from "../assets/img/project-img3.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import "animate.css";
import { useInView } from "react-intersection-observer";

export const Projects = () => {
  const { ref, inView } = useInView({ triggerOnce: true });

  const projects = [
    {
      title: "سایت فروشگاهی",
      description: "React / Node.js",
      imgUrl: projImg1,
    },
    {
      title: "داشبورد مدیریتی",
      description: "React / API Integration",
      imgUrl: projImg2,
    },
    {
      title: "سیستم رزرو آنلاین",
      description: "Full Stack Development",
      imgUrl: projImg3,
    },
    {
      title: "سایت شرکتی",
      description: "UI/UX Design",
      imgUrl: projImg1,
    },
    {
      title: "اپلیکیشن وب",
      description: "React App",
      imgUrl: projImg2,
    },
    {
      title: "پنل مدیریت",
      description: "Admin Dashboard",
      imgUrl: projImg3,
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <div
              ref={ref}
              className={inView ? "animate__animated animate__fadeIn" : ""}
            >
              <h2>نمونه‌کارها</h2>

              <p>
                مجموعه‌ای از پروژه‌های واقعی در زمینه طراحی رابط کاربری و توسعه
                وب که با تمرکز بر عملکرد، تجربه کاربری و طراحی مدرن ساخته
                شده‌اند.
              </p>
              <Tab.Container id="projects-tabs" defaultActiveKey="first">
                <Nav
                  variant="pills"
                  className="nav-pills mb-5 justify-content-center align-items-center"
                  id="pills-tab"
                >
                  <Nav.Item>
                    <Nav.Link eventKey="first">همه پروژه‌ها</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="second">طراحی وب</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="third">اپلیکیشن‌ها</Nav.Link>
                  </Nav.Item>
                </Nav>
                <Tab.Content
                  className={
                    inView ? "animate__animated animate__slideInUp" : ""
                  }
                >
                  <Tab.Pane eventKey="first">
                    <Row>
                      {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                      ))}
                    </Row>
                  </Tab.Pane>
                  <Tab.Pane eventKey="second">
                    <p className="text-center">
                      پروژه‌های این بخش به‌زودی قرار خواهند گرفت.
                    </p>
                  </Tab.Pane>
                  <Tab.Pane eventKey="third">
                    <p>پروژه‌های این بخش به‌زودی قرار خواهند گرفت.</p>
                  </Tab.Pane>
                </Tab.Content>
              </Tab.Container>
            </div>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="" />
    </section>
  );
};
