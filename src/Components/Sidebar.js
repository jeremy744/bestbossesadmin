import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { styled } from '@mui/material/styles';
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import { logout } from "../utils/auth";
import { routes } from "../Routes/RoutesName";

const drawerWidth = 240;

const StyledAppBar = styled(AppBar)({
  zIndex: 1300,
  backgroundColor: '#ffffff',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  marginLeft: drawerWidth,
  width: `calc(100% - ${drawerWidth}px)`,
});

const SidebarContainer = styled('div')({
  width: drawerWidth,
  height: '100vh',
  position: 'fixed',
  left: 0,
  top: 0,
  overflowX: 'hidden',
  backgroundColor: '#ffffff',
  boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)',
  zIndex: 1200,
  display: 'flex',
  flexDirection: 'column',
  overflowY: 'auto',
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '100vh',
    backgroundColor: '#ffffff',
    zIndex: -1,
  },
});

const LogoContainer = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '24px 16px',
  borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
});

const StyledListItem = styled(ListItem, {
  shouldForwardProp: (prop) => prop !== 'isSelected',
})(({ theme, isSelected }) => ({
  borderRadius: '0',
  padding: '12px 16px',
  minHeight: '48px',
  cursor: 'pointer',
  transition: 'all 0.2s ease-in-out',
  backgroundColor: isSelected ? '#e0e7ff' : 'transparent',
  '&:hover': {
    backgroundColor: isSelected ? '#e0e7ff' : 'rgba(0, 0, 0, 0.04)',
    '& .MuiListItemIcon-root': {
      color: '#4f46e5',
    },
    '& .nav-text': {
      color: '#12188A',
      fontWeight: '600',
    }
  },
  '& .MuiListItemIcon-root': {
    minWidth: '40px',
    justifyContent: 'center',
    color: isSelected ? '#4f46e5' : '#64748b',
    transition: 'color 0.2s ease-in-out',
  },
  '& .nav-text': {
    fontSize: '14px',
    fontWeight: isSelected ? '600' : '500',
    color: isSelected ? '#12188A' : '#000000',
    marginLeft: '12px',
    transition: 'all 0.2s ease-in-out',
  },
}));


const LogoutButton = styled('div')({
  display: 'flex',
  width: '116px',
  height: '44px',
  padding: '0 16px',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '8px',
  borderRadius: '52px',
  border: '1px solid #12188A',
  backgroundColor: '#12188A',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: '#0e146b',
  },
  '& svg': {
    color: 'white',
    width: '16px',
    height: '16px',
  },
  '& .logout-text': {
    color: 'white',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '20px',
  }
});

export default function Sidebar({ Loading, children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [hoveredItem, setHoveredItem] = useState(null);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', overflowX: 'hidden' }}>
      <CssBaseline />
      <StyledAppBar position="fixed">
        <Toolbar style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <LogoutButton onClick={() => logout(navigate)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16,17 21,12 16,7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span className="logout-text">Logout</span>
          </LogoutButton>
        </Toolbar>
      </StyledAppBar>

      {!Loading && (
        <>
          <SidebarContainer>
            <LogoContainer>
              <img src="/assets/bosses__logo.svg" alt="Best Bosses Logo" style={{ maxWidth: '160px', height: 'auto' }} />
            </LogoContainer>
            <List style={{ padding: '16px 0', flexGrow: 1 }}>
              {routes.map((route, index) => {
                const isSelected = location.pathname === `/${route.name}` ||
                  (route.name === 'dashboard' && location.pathname === '/');
                const isHovered = hoveredItem === index;

                return (
                  <Link
                    key={index}
                    to={`/${route.name}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <StyledListItem
                      onMouseEnter={() => setHoveredItem(index)}
                      onMouseLeave={() => setHoveredItem(null)}
                      isSelected={isSelected}
                      style={{ textDecoration: 'none' }}
                    >
                      <ListItemIcon>
                        <span style={{
                          fontSize: '20px',
                          color: isSelected || isHovered ? '#4f46e5' : '#64748b',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {isSelected || isHovered ? (route.hoverIcon || route.icon) : route.icon}
                        </span>
                      </ListItemIcon>
                      <span className="nav-text">
                        {route.title}
                      </span>
                    </StyledListItem>
                  </Link>
                );
              })}
            </List>
          </SidebarContainer>
          {children}
        </>
      )}
    </div>
  );
}