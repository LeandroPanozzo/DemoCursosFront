// components/HomePage.jsx
import { BookOpen, Clock, Users, Award, ChevronRight, Check } from 'lucide-react';
import '../base.css';
import './homepage.css';

function HomePage({ onCourseClick, courses }) {
  return (
    <div className="page-container">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <div className="logo-circle">CR</div>
              <div>
                <h1 className="header-title">Crystal Research</h1>
                <p className="header-subtitle">Specialized English Training</p>
              </div>
            </div>
            <div className="header-right">
              <div className="mentor-info">
                <p className="mentor-label">Certified Mentor</p>
                <p className="mentor-name">Mariana Abdala</p>
              </div>
              <div className="mentor-avatar"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              🎉 Celebrando 20 años de excelencia
            </div>
            <h2 className="hero-title">
              Fluidez y Confianza para Expresarte y Crecer
            </h2>
            <p className="hero-description">
              en Investigación Clínica
            </p>
            <div className="hero-stats">
              <div className="stat-card">
                <p className="stat-label">Grupos Reducidos</p>
                <p className="stat-value">5 personas</p>
              </div>
              <div className="stat-card">
                <p className="stat-label">Modalidad</p>
                <p className="stat-value">Virtual Training</p>
              </div>
              <div className="stat-card">
                <p className="stat-label">Certificación</p>
                <p className="stat-value">Internacional</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="courses-section">
        <div className="container">
          <div className="section-header">
            <h3 className="section-title">Nuestros Cursos</h3>
            <p className="section-description">
              Programas especializados diseñados para profesionales de la investigación clínica y salud
            </p>
          </div>

          <div className="courses-grid">
            {courses.map((course) => (
              <div
                key={course.id}
                className="course-card"
                onClick={() => onCourseClick(course)}
              >
                <div className="course-image-container">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="course-image"
                  />
                  <div className="course-price">${course.price}</div>
                </div>
                
                <div className="course-content">
                  <div className="course-subtitle">{course.subtitle}</div>
                  <h4 className="course-title">{course.title}</h4>
                  <p className="course-description">{course.description}</p>
                  
                  <div className="course-info">
                    <div className="info-item">
                      <Clock className="info-icon" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="info-item">
                      <Users className="info-icon" />
                      <span>{course.students}</span>
                    </div>
                    <div className="info-item">
                      <Award className="info-icon" />
                      <span>Nivel: {course.level}</span>
                    </div>
                  </div>

                  <div className="course-features-section">
                    <ul className="course-features">
                      {course.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="feature-item">
                          <Check className="check-icon" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button className="btn-primary">
                      Ver Detalles
                      <ChevronRight className="btn-icon" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container contact-content">
          <h3 className="contact-title">¿Tienes preguntas?</h3>
          <p className="contact-description">Contáctanos para más información sobre nuestros cursos</p>
          <div className="contact-info">
            <div className="contact-item">
              <span>📱 WhatsApp:</span>
              <a href="https://wa.me/51994114304" className="contact-link">(51) 994114304</a>
            </div>
            <div className="contact-item">
              <span>📧 Email:</span>
              <a href="mailto:info@crystal-research.com.pe" className="contact-link">info@crystal-research.com.pe</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <p className="footer-text">© 2025 Crystal Research. Todos los derechos reservados.</p>
          <p className="footer-subtext">Celebrating 20 years of excellence in specialized English training</p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;