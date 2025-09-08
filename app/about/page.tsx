'use client';
import React from 'react';
import { Container, Grid, Typography, Paper, Avatar, Box } from '@mui/material';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const AboutMe = () => {
    return (
        <>
            <Navbar />
            <Container maxWidth="lg" sx={{ py: 10 }}>
                <Grid container spacing={6}>
                    {/* Tentang Usaha */}
                    <Grid item xs={12} md={6}>
                        <Paper
                            sx={{
                                p: 4,
                                height: '100%',
                                background: 'linear-gradient(135deg, #1a1a1a 0%, #4b4b4bff 100%)',

                                color: 'white',
                                borderRadius: 3,
                            }}
                            elevation={3}
                        >
                            <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
                                Tentang AURA
                            </Typography>
                            <Typography variant="body1" sx={{ mb: 2 }}>
                                <strong>AURA</strong> adalah nama yang baik dan penuh keberuntungan
                                yang dijadikan sebagai nama usaha dengan beberapa bidang utama:
                            </Typography>
                            <ul>
                                <li>
                                    <strong>AURA PROJECT</strong> – Bidang usaha konstruksi, bangun
                                    rumah, renovasi, interior, taman, event, kitchen set, dan lain-lain.
                                </li>
                                <li>
                                    <strong>AURA HOME SERVICE</strong> – Pelayanan rumah tangga
                                    seperti instalasi AC, listrik, pipa, elektronik, cuci AC, cleaning
                                    service, hingga perbaikan perabot.
                                </li>
                                <li>
                                    <strong>AURA JASA</strong> – Pengadaan barang & jasa serta
                                    pembuatan dokumen pribadi dan usaha (KTP, KK, NPWP, izin usaha,
                                    PT, NIB, dll).
                                </li>
                                <li>
                                    <strong>AURA MONEY</strong> – Konsultan keuangan untuk solusi
                                    pembiayaan, leasing, dan kredit kendaraan.
                                </li>
                            </ul>
                        </Paper>
                    </Grid>

                    {/* Tentang Owner */}
                    <Grid item xs={12} md={6}>
                        <Paper
                            sx={{
                                p: 4,
                                height: '100%',
                                background: 'linear-gradient(135deg, #1a1a1a 0%,#4b4b4bff  100%)',
                                borderRadius: 3,
                            }}
                            elevation={3}
                        >
                            <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
                                <Grid item>
                                    <Avatar
                                        src="/avatars/bobby.jpg" // ganti dengan path foto owner
                                        alt="Bobby Rahman"
                                        sx={{ width: 70, height: 70 }}
                                    />
                                </Grid>
                                <Grid item>
                                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                                        Bobby Rahman
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Founder & Owner AURA
                                    </Typography>
                                </Grid>
                            </Grid>

                            <Typography variant="body1" sx={{ mb: 2 }}>
                                Bobby Rahman adalah sosok yang dikenal luas dalam dunia keuangan dan
                                bisnis. Dengan pengalaman yang kaya, ia telah membangun reputasi yang
                                solid di berbagai bidang, termasuk pembiayaan dan leasing.
                            </Typography>

                            <Typography variant="body1" sx={{ mb: 2 }}>
                                Bobby memiliki keahlian dalam memberikan solusi keuangan yang inovatif,
                                yang membuatnya menjadi pilihan utama bagi banyak klien. Sebagai
                                profesional, ia sering terlibat dalam berbagai proyek dan kolaborasi
                                dengan lembaga keuangan terkemuka.
                            </Typography>

                            <Typography variant="body1">
                                Ia juga dikenal sebagai <strong>Kak Bobby</strong>, yang menunjukkan
                                kedekatannya dengan rekan-rekan dan klien. Pendekatan ramah serta
                                komunikatif membuatnya mudah didekati dan dipercaya banyak orang.
                            </Typography>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>

            <Box sx={{ py: 4, bgcolor: '#0a0a0a', borderTop: '1px solid #333' }}>
                <Container maxWidth="lg">
                    <Footer />
                </Container>
            </Box>
        </>

    );
};

export default AboutMe;
