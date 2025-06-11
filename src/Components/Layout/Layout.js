import React from 'react';
import { styled } from '@mui/material/styles';

const drawerWidth = 240;


const MainContent = styled('main')({
  flexGrow: 1,
  padding: "24px",
  backgroundColor: "#f5f6fe",
  minHeight: "100vh",
  marginLeft: drawerWidth,
  width: `calc(100% - ${drawerWidth}px)`,
  marginTop: "64px"
});

const Layout = ({ children }) => {
  return (
    <MainContent>
      {children}
    </MainContent>
  );
};

export default Layout;
