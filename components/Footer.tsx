import React, { useState } from 'react';
import { Box, Container, Typography, Grid, List, ListItem } from '@mui/material';

const Footer = () => {
    const [language] = useState('en');

    return (
        <Box sx={{ position: 'relative', bgcolor: '#0a0a0a', borderTop: '1px solid #333', color: '#ddd' }}>
            <Container maxWidth="lg" sx={{ py: 6 }}>
                {/* Footer Content */}
                <Grid container spacing={4} justifyContent="center" textAlign="left">
                    {/* Brand */}
                    <Grid item xs={12} md={4}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#fff' }}>
                            AURA MAJU
                        </Typography>
                        <Typography variant="body2">
                            Solusi terpadu untuk kehidupan yang lebih baik dengan layanan profesional dan terpercaya.
                        </Typography>
                    </Grid>

                    {/* Contact */}
                    <Grid item xs={12} md={4}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#fff' }}>
                            Kontak
                        </Typography>
                        <Typography variant="body2">
                            📞 +62 821-8171-1168 <br />
                            ✉️ info@auramaju.com <br />
                            📍 Palembang, Sumatera Selatan
                        </Typography>
                    </Grid>

                    {/* Services */}
                    <Grid item xs={12} md={4}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#fff' }}>
                            Layanan
                        </Typography>
                        <List sx={{ p: 0 }}>
                            {['AURa HOME SERVICE', 'AURa MONEY', 'AURa JASA', 'AURa PROJECT'].map((service, i) => (
                                <ListItem key={i} sx={{ p: 0, display: 'list-item', listStyleType: 'disc', ml: 2 }}>
                                    <Typography variant="body2">{service}</Typography>
                                </ListItem>
                            ))}
                        </List>
                    </Grid>
                </Grid>

                {/* Footer Bottom */}
                <Box mt={5} textAlign="center">
                    <Typography variant="body2" sx={{ color: '#aaa' }}>
                        © 2025 PT Aura Pasti Maju. All rights reserved.
                    </Typography>
                </Box>
            </Container>

            {/* Logo in bottom-left */}
            <Box
                component="img"
                src="/logo_aura3.png" // ganti dengan path logo kamu
                alt="Aura Maju Logo"
                sx={{
                    position: 'absolute',
                    bottom: -20, // biar menyembul keluar
                    right: 20,
                    width: 150,
                    height: 'auto',
                    opacity: 0.9,
                }}
            />
        </Box>
    );
};

export default Footer;
