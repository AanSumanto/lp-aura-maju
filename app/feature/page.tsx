

'use client';
import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Paper,
  Button,
} from '@mui/material';
import {
  CheckCircle,
  TrendingUp,
  Security,
  Psychology,
  HomeRepairService,
  AccountBalanceWallet,
  BuildCircle,
  Lightbulb,
} from '@mui/icons-material';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const FeaturesPage = () => {
  // ✅ Core AURa Features
  const coreFeatures = [
    {
      icon: <HomeRepairService sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Home Service',
      description:
        'Layanan perbaikan dan kebutuhan rumah tangga dengan tenaga profesional.',
      features: [
        'Servis AC & elektronik',
        'Bersih-bersih rumah',
        'Perbaikan instalasi',
        'Layanan cepat & terjamin',
      ],
    },
    {
      icon: <AccountBalanceWallet sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Money',
      description:
        'Solusi keuangan modern untuk kebutuhan harian Anda.',
      features: [
        'Pembayaran tagihan',
        'Transfer & top-up',
        'Manajemen keuangan',
        'Promo & cashback menarik',
      ],
    },
    {
      icon: <BuildCircle sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Jasa',
      description:
        'Platform penghubung dengan tenaga ahli berbagai bidang.',
      features: [
        'Jasa desain & IT',
        'Konsultasi bisnis',
        'Jasa transportasi',
        'Support profesional',
      ],
    },
    {
      icon: <Lightbulb sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Project',
      description:
        'Dukungan untuk project skala kecil hingga besar.',
      features: [
        'Kolaborasi tim',
        'Monitoring project',
        'Laporan transparan',
        'Hasil yang terukur',
      ],
    },
  ];

  // ✅ Platform Capabilities → jadi kategori layanan
  const platformFeatures = [
    {
      category: 'Kemudahan',
      items: [
        'Satu aplikasi untuk semua layanan',
        'Proses cepat & praktis',
        'Interface ramah pengguna',
        'Bisa diakses kapan saja',
      ],
    },
    {
      category: 'Keamanan',
      items: [
        'Data terlindungi enkripsi',
        'Transaksi aman & terverifikasi',
        'Garansi layanan',
        'Tenaga profesional tersertifikasi',
      ],
    },
    {
      category: 'Kinerja',
      items: [
        'Respon cepat',
        'Jangkauan luas',
        'Harga transparan',
        'Layanan konsisten',
      ],
    },
    {
      category: 'Dukungan',
      items: [
        'Customer service 24/7',
        'Live chat & call center',
        'Sistem ticketing',
        'Komunitas pengguna aktif',
      ],
    },
  ];

  // ✅ Integrations → dukungan AURa
  const integrations = [
    { name: 'Mobile App', status: 'Active' },
    { name: 'Web Dashboard', status: 'Active' },
    { name: 'E-Wallet', status: 'Active' },
    { name: 'Bank Transfer', status: 'Active' },
    { name: 'Customer Care 24/7', status: 'Recommended' },
    { name: 'Partner API', status: 'Coming Soon' },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Box
        sx={{
          pt: 12,
          pb: 8,
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
          position: 'relative',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Chip
              label="✨ Layanan AURa"
              variant="outlined"
              sx={{ color: 'primary.main', borderColor: 'primary.main', mb: 3 }}
            />
            <Typography
              variant="h1"
              sx={{
                mb: 3,
                background:
                  'linear-gradient(45deg, #ffffff 30%, #7505f6ff 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              All-in-One Solution with AURa
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ maxWidth: 600, mx: 'auto' }}
            >
              Dari layanan rumah tangga, keuangan, jasa, hingga project –
              semua bisa dihandle dalam satu platform.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Core Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h2" align="center" sx={{ mb: 6 }}>
          Layanan Utama AURa
        </Typography>
        <Grid container spacing={4}>
          {coreFeatures.map((feature, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card sx={{ height: '100%', p: 2 }}>
                <CardContent>
                  <Box sx={{ mb: 3, textAlign: 'center' }}>{feature.icon}</Box>
                  <Typography variant="h4" align="center" sx={{ mb: 2 }}>
                    {feature.title}
                  </Typography>
                  <Typography
                    color="text.secondary"
                    align="center"
                    sx={{ mb: 3 }}
                  >
                    {feature.description}
                  </Typography>
                  <List>
                    {feature.features.map((item, idx) => (
                      <ListItem key={idx} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckCircle
                            sx={{ color: 'primary.main', fontSize: 20 }}
                          />
                        </ListItemIcon>
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Platform Features Section */}
      <Box sx={{ py: 8, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" sx={{ mb: 6, color: 'black' }}>
            Kenapa Memilih AURa?
          </Typography>
          <Grid container spacing={4}>
            {platformFeatures.map((category, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Paper sx={{ p: 3, height: '100%' }}>
                  <Typography
                    variant="h5"
                    color="primary.main"
                    sx={{ mb: 3 }}
                  >
                    {category.category}
                  </Typography>
                  <List>
                    {category.items.map((item, idx) => (
                      <ListItem key={idx} sx={{ py: 0.5, pl: 0 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckCircle
                            sx={{ color: 'primary.main', fontSize: 18 }}
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={item}
                          primaryTypographyProps={{ variant: 'body2', color: 'black' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Integrations Section */}

      {/* Impact Section */}
      <Box sx={{ py: 8, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" sx={{ mb: 6, color: 'black' }}>
            Dampak & Manfaat
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 3, textAlign: 'center' }}>
                <TrendingUp sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                <Typography variant="h4" sx={{ mb: 1 }}>
                  +10K
                </Typography>
                <Typography color="text.secondary">Pengguna Aktif</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 3, textAlign: 'center' }}>
                <Psychology sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                <Typography variant="h4" sx={{ mb: 1 }}>
                  95%
                </Typography>
                <Typography color="text.secondary">Kepuasan Pengguna</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 3, textAlign: 'center' }}>
                <Security sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                <Typography variant="h4" sx={{ mb: 1 }}>
                  100%
                </Typography>
                <Typography color="text.secondary">
                  Transaksi Aman
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 8,
          background: 'linear-gradient(45deg, #EBF3FB 30%, #EBF3FB 90%)',
          color: 'black',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h2" sx={{ mb: 2, color: 'black' }}>
              Siap Menggunakan AURa?
            </Typography>
            <Typography
              variant="h6"
              sx={{ mb: 4, color: 'rgba(0,0,0,0.7)' }}
            >
              Hubungi kami sekarang dan rasakan kemudahan dalam satu platform
            </Typography>
            <a href="https://wa.me/6282181711168?text=Halo%20saya%20tertarik%20dengan%20layanan%20AURa" target="_blank" rel="noopener noreferrer">
              <Button
                variant="contained"
                size="large"
                sx={{
                  py: 2,
                  px: 4,
                  bgcolor: 'black',
                  color: 'primary.secondary',
                  '&:hover': { bgcolor: '#333' },
                }}
              >
                Mulai Sekarang
              </Button>
            </a>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 4, bgcolor: '#0a0a0a', borderTop: '1px solid #333' }}>
        <Container maxWidth="lg">
          <Footer />
        </Container>
      </Box>
    </>
  );
};

export default FeaturesPage;