import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Navigation } from './Navigation';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Navigation />
      <main className="flex-1 container mx-auto px-4">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
