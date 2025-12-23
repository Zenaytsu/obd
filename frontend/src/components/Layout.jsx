import React from 'react';
import { Container } from 'react-bootstrap';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const Layout = ({ 
  children, 
  showNavbar = true, 
  showFooter = true,
  fluid = false,
  className = '',
  navbarProps = {},
  footerProps = {}
}) => {
  return (
    <div className={`d-flex flex-column min-vh-100 ${className}`}>
      {showNavbar && <Navbar {...navbarProps} />}
      
      <main className="flex-grow-1">
        <Container fluid={fluid} className="py-4">
          {children}
        </Container>
      </main>
      
      {showFooter && <Footer {...footerProps} />}
    </div>
  );
};

// Варианты Layout для разных страниц
export const AuthLayout = ({ children }) => {
  return (
    <Layout
      showNavbar={false}
      showFooter={false}
      className="bg-light"
    >
      <div className="d-flex align-items-center justify-content-center min-vh-100">
        <div className="w-100" style={{ maxWidth: '400px' }}>
          {children}
        </div>
      </div>
    </Layout>
  );
};

export const AdminLayout = ({ children }) => {
  return (
    <Layout
      navbarProps={{
        variant: 'dark',
        bg: 'dark'
      }}
      footerProps={{
        variant: 'dark'
      }}
      fluid={true}
    >
      {children}
    </Layout>
  );
};

export const DashboardLayout = ({ children }) => {
  return (
    <Layout
      className="bg-light"
    >
      {children}
    </Layout>
  );
};

export const FullWidthLayout = ({ children }) => {
  return (
    <Layout fluid={true}>
      {children}
    </Layout>
  );
};