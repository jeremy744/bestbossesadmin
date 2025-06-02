import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { styled, useTheme } from '@mui/material/styles';
import Drawer from "@mui/material/Drawer";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Tooltip from "@mui/material/Tooltip";
import { KeyboardBackspace } from "@mui/icons-material";
import { logout } from "../utils/auth";
import { routes } from "../Routes/RoutesName";
import AppRoutes from "../Routes/index";

const drawerWidth = 240;

const StyledAppBar = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const StyledDrawer = styled(Drawer)(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  ...(open && {
    width: drawerWidth,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
  ...(!open && {
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
      width: `calc(${theme.spacing(9)} + 1px)`,
    },
  }),
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })`
  flex-grow: 1;
  padding: 24px;
  margin-left: ${({ open }) => (open ? drawerWidth : 57)}px;
  transition: margin 195ms cubic-bezier(0.4, 0, 0.6, 1) 0ms;
`;

const SelectedLink = styled(Link)(({ theme, selected }) => ({
  display: 'block',
  textDecoration: 'none',
  color: 'inherit',
  '&:hover': {
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
  },
  ...(selected && {
    backgroundColor: '#c4c7ff',
    color: '#12188A',
  }),
}));

export default function Sidebar({ Loading, children }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  let data = JSON.parse(localStorage.getItem("info"));
  const userName = data?.userName;
  
  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  return (
    <div className="scrollbar">
      <CssBaseline />
      <StyledAppBar position="fixed" open={open}>
        <Toolbar style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              onClick={handleDrawerOpen}
              edge="start"
              sx={{
                marginRight: 5,
                ...(open && { display: 'none' }),
              }}
            >
              <MenuIcon />
            </IconButton>
            <img src="/assets/bosses__logo.svg" alt="Logo" style={{ width: '70px' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <h1 style={{ fontSize: '16px', fontWeight: 200, margin: 0 }}>Hello, {userName}</h1>
            <div
              onClick={() => logout(navigate)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                borderRadius: '20px',
                padding: '10px 15px',
                border: '1px solid #232660',
                cursor: 'pointer',
              }}
            >
              <img src="/assets/logout__icon.svg" alt="Logout" />
              <p style={{ color: '#232660', margin: 0 }}>Logout</p>
            </div>
          </div>
        </Toolbar>
      </StyledAppBar>
      
      {!Loading && (
        <>
          <StyledDrawer variant="permanent" open={open}>
            <DrawerHeader>
              <IconButton onClick={handleDrawerClose}>
                {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
              </IconButton>
            </DrawerHeader>
            <Divider />
            <List style={{ minHeight: '100vh' }}>
              {routes.map((route, index) => (
                <SelectedLink
                  key={index}
                  to={"/dashboard/" + route.name.toLowerCase()}
                  selected={location.pathname === "/dashboard/" + route.name.toLowerCase()}
                  onClick={handleDrawerClose}
                >
                  <Tooltip title={route.title} disableHoverListener={open} placement="right">
                    <ListItem button>
                      {route?.src ? (
                        <img src={route.src} alt={route.title} style={{ width: '27px' }} />
                      ) : (
                        <span style={{ fontSize: '25px', marginRight: '15px' }}>
                          {route.icon}
                        </span>
                      )}
                      {open && (
                        <span style={{ fontWeight: 500, marginBottom: '3px' }}>
                          {route.title}
                        </span>
                      )}
                    </ListItem>
                  </Tooltip>
                </SelectedLink>
              ))}
            </List>
          </StyledDrawer>
          <Main open={open}>
            <DrawerHeader />
            {children}
          </Main>
        </>
      )}
    </div>
  );
}