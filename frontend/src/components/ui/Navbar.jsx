import React, { useState } from 'react';
import { 
  Navbar as BootstrapNavbar, 
  Nav, 
  Container, 
  NavDropdown, 
  Form, 
  Button,
  Offcanvas
} from 'react-bootstrap';
import { 
  FaUser, 
  FaMusic, 
  FaHome, 
  FaSearch, 
  FaBars,
  FaSignOutAlt,
  FaCog,
  FaBell,
  FaHeart
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

export const Navbar = ({
  user = null,
  onLogout = () => {},
  onSearch = () => {},
  brand = 'Music App',
  variant = 'dark', // 'light' или 'dark'
  bg = 'dark',
  showSearch = true,
  showUserMenu = true,
  showNotifications = true,
  className = ''
}) => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { label: 'Главная', href: '/', icon: FaHome },
    { label: 'Песни', href: '/songs', icon: FaMusic },
    { label: 'Исполнители', href: '/singers', icon: FaUser },
    { label: 'Альбомы', href: '/albums', icon: FaMusic },
    { label: 'Избранное', href: '/favorites', icon: FaHeart },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <>
      <BootstrapNavbar 
        bg={bg} 
        variant={variant} 
        expand="lg" 
        className={`shadow-sm ${className}`}
        sticky="top"
      >
        <Container fluid>
          {/* Мобильное меню кнопка */}
          <Button
            variant="outline-light"
            className="d-lg-none me-2"
            onClick={() => setShowOffcanvas(true)}
          >
            <FaBars />
          </Button>

          {/* Бренд/логотип */}
          <BootstrapNavbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <FaMusic className="me-2" />
            <span className="fw-bold">{brand}</span>
          </BootstrapNavbar.Brand>

          {/* Поиск (на десктопе) */}
          {showSearch && (
            <Form 
              className="d-none d-lg-flex ms-auto me-3" 
              style={{ maxWidth: '400px', width: '100%' }}
              onSubmit={handleSearch}
            >
              <div className="input-group">
                <Form.Control
                  type="search"
                  placeholder="Поиск песен, исполнителей, альбомов..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-end-0"
                />
                <Button 
                  variant="outline-light" 
                  type="submit"
                  className="border-start-0 border-end-0"
                >
                  <FaSearch />
                </Button>
              </div>
            </Form>
          )}

          {/* Desktop меню */}
          <BootstrapNavbar.Collapse id="navbar-nav" className="d-none d-lg-block">
            <Nav className="ms-auto align-items-center">
              {/* Основные ссылки */}
              {navLinks.map((link, index) => (
                <Nav.Link 
                  key={index} 
                  as={Link} 
                  to={link.href}
                  className="mx-2"
                >
                  <link.icon className="me-1" />
                  {link.label}
                </Nav.Link>
              ))}

              {/* Уведомления */}
              {showNotifications && user && (
                <Nav.Link as={Link} to="/notifications" className="mx-2 position-relative">
                  <FaBell />
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    3
                    <span className="visually-hidden">уведомления</span>
                  </span>
                </Nav.Link>
              )}

              {/* Меню пользователя */}
              {showUserMenu && user ? (
                <NavDropdown
                  title={
                    <div className="d-flex align-items-center">
                      {user.avatar ? (
                        <img 
                          src={user.avatar} 
                          alt={user.name} 
                          className="rounded-circle me-2" 
                          width="32" 
                          height="32" 
                        />
                      ) : (
                        <FaUser className="me-2" />
                      )}
                      <span>{user.name}</span>
                    </div>
                  }
                  id="user-dropdown"
                  align="end"
                >
                  <NavDropdown.Item as={Link} to="/profile">
                    <FaUser className="me-2" />
                    Профиль
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/settings">
                    <FaCog className="me-2" />
                    Настройки
                  </NavDropdown.Item>
                  {user.role === 'admin' && (
                    <NavDropdown.Item as={Link} to="/admin">
                      <FaCog className="me-2" />
                      Админ-панель
                    </NavDropdown.Item>
                  )}
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={onLogout}>
                    <FaSignOutAlt className="me-2" />
                    Выйти
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <div className="d-flex gap-2 ms-3">
                  <Button as={Link} to="/login" variant="outline-light" size="sm">
                    Войти
                  </Button>
                  <Button as={Link} to="/register" variant="primary" size="sm">
                    Регистрация
                  </Button>
                </div>
              )}
            </Nav>
          </BootstrapNavbar.Collapse>

          {/* Мобильная версия: кнопка входа */}
          {!user && (
            <div className="d-lg-none">
              <Button 
                as={Link} 
                to="/login" 
                variant="outline-light" 
                size="sm"
                className="me-2"
              >
                Войти
              </Button>
            </div>
          )}
        </Container>
      </BootstrapNavbar>

      {/* Offcanvas меню для мобильных */}
      <Offcanvas 
        show={showOffcanvas} 
        onHide={() => setShowOffcanvas(false)}
        placement="start"
        className="d-lg-none"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="d-flex align-items-center">
            <FaMusic className="me-2" />
            {brand}
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {/* Поиск в мобильном меню */}
          {showSearch && (
            <Form className="mb-4" onSubmit={handleSearch}>
              <div className="input-group">
                <Form.Control
                  type="search"
                  placeholder="Поиск..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button variant="primary" type="submit">
                  <FaSearch />
                </Button>
              </div>
            </Form>
          )}

          {/* Навигация в мобильном меню */}
          <Nav className="flex-column">
            {navLinks.map((link, index) => (
              <Nav.Link 
                key={index} 
                as={Link} 
                to={link.href}
                onClick={() => setShowOffcanvas(false)}
                className="d-flex align-items-center py-3 border-bottom"
              >
                <link.icon className="me-3" />
                {link.label}
              </Nav.Link>
            ))}

            {/* Раздел пользователя */}
            {user ? (
              <>
                <div className="border-bottom py-3">
                  <div className="d-flex align-items-center mb-3">
                    {user.avatar ? (
                      <img 
                        src={user.avatar} 
                        alt={user.name} 
                        className="rounded-circle me-3" 
                        width="48" 
                        height="48" 
                      />
                    ) : (
                      <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px' }}>
                        <FaUser size={24} className="text-light" />
                      </div>
                    )}
                    <div>
                      <h6 className="mb-0">{user.name}</h6>
                      <small className="text-muted">{user.email}</small>
                    </div>
                  </div>
                  
                  <Nav className="flex-column">
                    <Nav.Link as={Link} to="/profile" onClick={() => setShowOffcanvas(false)}>
                      <FaUser className="me-2" />
                      Профиль
                    </Nav.Link>
                    <Nav.Link as={Link} to="/settings" onClick={() => setShowOffcanvas(false)}>
                      <FaCog className="me-2" />
                      Настройки
                    </Nav.Link>
                    {user.role === 'admin' && (
                      <Nav.Link as={Link} to="/admin" onClick={() => setShowOffcanvas(false)}>
                        <FaCog className="me-2" />
                        Админ-панель
                      </Nav.Link>
                    )}
                    <Nav.Link as={Link} to="/notifications" onClick={() => setShowOffcanvas(false)}>
                      <FaBell className="me-2" />
                      Уведомления
                    </Nav.Link>
                  </Nav>
                </div>

                <Button 
                  variant="outline-danger" 
                  className="w-100 mt-3"
                  onClick={() => {
                    onLogout();
                    setShowOffcanvas(false);
                  }}
                >
                  <FaSignOutAlt className="me-2" />
                  Выйти
                </Button>
              </>
            ) : (
              <div className="mt-3">
                <Button 
                  as={Link} 
                  to="/login" 
                  variant="primary" 
                  className="w-100 mb-2"
                  onClick={() => setShowOffcanvas(false)}
                >
                  Войти
                </Button>
                <Button 
                  as={Link} 
                  to="/register" 
                  variant="outline-primary" 
                  className="w-100"
                  onClick={() => setShowOffcanvas(false)}
                >
                  Регистрация
                </Button>
              </div>
            )}
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

// Специальные варианты Navbar
export const AuthNavbar = () => (
  <Navbar
    showSearch={false}
    showUserMenu={false}
    variant="dark"
    bg="primary"
  />
);

export const AdminNavbar = () => (
  <Navbar
    variant="dark"
    bg="dark"
    brand="Admin Panel"
    showSearch={false}
  />
);

export const LandingNavbar = () => (
  <Navbar
    variant="light"
    bg="light"
    className="border-bottom"
  />
);