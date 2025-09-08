'use client';
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon } from '@mui/icons-material';
import Link from 'next/link';

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const menuItems = [
    { text: 'Home', href: '/' },
    { text: 'Features', href: '/feature' },
    { text: 'Tentang AURa', href: '/about' },
  ];

  const toggleDrawer = (open: boolean) => {
    setDrawerOpen(open);
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          background: 'rgba(10, 10, 10, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid #333'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <Box
              component="img"
              src="/logo_aura3.png" // ganti sesuai path/logo kamu
              alt="Aura Maju Logo"
              sx={{
                height: 40, // atur tinggi logo
                width: 'auto',
                cursor: 'pointer',
              }}
            />
          </Link>

          {isMobile ? (
            <IconButton
              edge="start"
              color="inherit"
              onClick={() => toggleDrawer(true)}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              {menuItems.map((item) => (
                <Link key={item.text} href={item.href} style={{ textDecoration: 'none' }}>
                  <Button color="inherit" sx={{ color: 'text.primary' }}>
                    {item.text}
                  </Button>
                </Link>
              ))}

              <a href="https://wa.me/6282181711168?text=Halo%20saya%20tertarik%20dengan%20layanan%20AURa" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ ml: 2 }}
                >
                  Get Started
                </Button>
              </a>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => toggleDrawer(false)}
      >
        <Box sx={{ width: 250, bgcolor: 'background.paper', height: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
            <IconButton onClick={() => toggleDrawer(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text}>
                <Link href={item.href} style={{ textDecoration: 'none', width: '100%' }}>
                  <ListItemText
                    primary={item.text}
                    sx={{ color: 'text.primary' }}
                    onClick={() => toggleDrawer(false)}
                  />
                </Link>
              </ListItem>
            ))}
            <ListItem>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={() => toggleDrawer(false)}
              >
                Get Started
              </Button>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;