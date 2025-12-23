import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube, 
  FaSpotify, 
  FaApple,
  FaGooglePlay,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from 'react-icons/fa';

export const Footer = ({ 
  variant = 'light', // 'light' или 'dark'
  showSocialLinks = true,
  showQuickLinks = true,
  showContactInfo = true,
  showCopyright = true,
  showAppLinks = true,
  className = ''
}) => {
  const bgClass = variant === 'dark' ? 'bg-dark text-light' : 'bg-light text-dark';
  const textClass = variant === 'dark' ? 'text-light' : 'text-dark';
  const borderClass = variant === 'dark' ? 'border-secondary' : 'border-light';
  
  const quickLinks = [
    { label: 'Главная', href: '/' },
    { label: 'О нас', href: '/about' },
    { label: 'Песни', href: '/songs' },
    { label: 'Исполнители', href: '/singers' },
    { label: 'Альбомы', href: '/albums' },
    { label: 'Жанры', href: '/genres' },
    { label: 'Подписка', href: '/subscription' },
    { label: 'Контакты', href: '/contact' },
  ];

  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaYoutube, href: '#', label: 'YouTube' },
    { icon: FaSpotify, href: '#', label: 'Spotify' },
  ];

  const appLinks = [
    { icon: FaApple, href: '#', label: 'App Store' },
    { icon: FaGooglePlay, href: '#', label: 'Google Play' },
  ];

  const contactInfo = [
    { icon: FaEnvelope, text: 'support@musicapp.com', href: 'mailto:support@musicapp.com' },
    { icon: FaPhone, text: '+7 (999) 123-45-67', href: 'tel:+79991234567' },
    { icon: FaMapMarkerAlt, text: 'г. Москва, ул. Музыкальная, д. 1' },
  ];

  return (
    <footer className={`${bgClass} ${className} mt-auto`}>
      <Container className="py-5">
        <Row>
          {showQuickLinks && (
            <Col lg={3} md={6} className="mb-4">
              <h5 className="mb-4">Быстрые ссылки</h5>
              <ul className="list-unstyled">
                {quickLinks.map((link, index) => (
                  <li key={index} className="mb-2">
                    <a 
                      href={link.href} 
                      className={`text-decoration-none ${textClass} hover-primary`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Col>
          )}
          
          {showContactInfo && (
            <Col lg={3} md={6} className="mb-4">
              <h5 className="mb-4">Контакты</h5>
              <ul className="list-unstyled">
                {contactInfo.map((info, index) => (
                  <li key={index} className="mb-3 d-flex align-items-start">
                    <info.icon className={`me-2 mt-1 ${textClass}`} />
                    {info.href ? (
                      <a 
                        href={info.href} 
                        className={`text-decoration-none ${textClass} hover-primary`}
                      >
                        {info.text}
                      </a>
                    ) : (
                      <span className={textClass}>{info.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Col>
          )}
          
          {showAppLinks && (
            <Col lg={3} md={6} className="mb-4">
              <h5 className="mb-4">Наше приложение</h5>
              <p className={textClass}>
                Скачайте наше приложение для лучшего опыта прослушивания музыки
              </p>
              <div className="d-flex flex-column gap-2">
                {appLinks.map((app, index) => (
                  <a
                    key={index}
                    href={app.href}
                    className={`btn btn-outline-${variant === 'dark' ? 'light' : 'dark'} d-flex align-items-center justify-content-center py-2`}
                  >
                    <app.icon className="me-2" size={20} />
                    {app.label}
                  </a>
                ))}
              </div>
            </Col>
          )}
          
          {showSocialLinks && (
            <Col lg={3} md={6} className="mb-4">
              <h5 className="mb-4">Мы в соцсетях</h5>
              <p className={textClass}>
                Подписывайтесь на нас в социальных сетях, чтобы быть в курсе новинок
              </p>
              <div className="d-flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`${textClass} fs-4`}
                    aria-label={social.label}
                    title={social.label}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </Col>
          )}
        </Row>
        
        {showCopyright && (
          <Row className="mt-5 pt-4 border-top">
            <Col className="text-center">
              <p className={`mb-0 ${textClass}`}>
                &copy; {new Date().getFullYear()} Music App. Все права защищены.
              </p>
              <p className={`mb-0 small ${textClass}`}>
                При использовании материалов сайта ссылка обязательна.
              </p>
            </Col>
          </Row>
        )}
      </Container>
    </footer>
  );
};

// Простой Footer для страниц входа/регистрации
export const SimpleFooter = ({ variant = 'light' }) => {
  const bgClass = variant === 'dark' ? 'bg-dark text-light' : 'bg-light text-dark';
  
  return (
    <footer className={`${bgClass} py-3 mt-auto`}>
      <Container>
        <div className="text-center">
          <p className="mb-0 small">
            &copy; {new Date().getFullYear()} Music App
          </p>
        </div>
      </Container>
    </footer>
  );
};

// Footer для админ-панели
export const AdminFooter = () => {
  return (
    <footer className="bg-dark text-light py-3 mt-auto">
      <Container>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <span className="small">
              Админ-панель Music App
            </span>
          </div>
          <div>
            <span className="small">
              Версия 1.0.0
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
};