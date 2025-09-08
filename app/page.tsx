'use client';
import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Paper,
  IconButton,
} from '@mui/material';
import {
  Star,
  ArrowBackIos,
  ArrowForwardIos,
} from '@mui/icons-material';
import { Home, Payments, BuildCircle, Work, Security, FlashOn, Insights } from '@mui/icons-material';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  // Handle responsive cards per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 900) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1200) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-slide effect with responsive logic
  useEffect(() => {
    const maxSlide = Math.max(0, testimonials.length - cardsPerView);

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev >= maxSlide ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [cardsPerView]);

  const nextSlide = () => {
    const maxSlide = Math.max(0, testimonials.length - cardsPerView);
    setCurrentSlide((prev) =>
      prev >= maxSlide ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    const maxSlide = Math.max(0, testimonials.length - cardsPerView);
    setCurrentSlide((prev) =>
      prev === 0 ? maxSlide : prev - 1
    );
  };

  const features = [
    {
      icon: <BuildCircle sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'AURa PROJECT',
      description:
        'Melayani konstruksi, bangun rumah, renovasi, interior, taman, kitchen set, hingga event dengan tim profesional.',
    },
    {
      icon: <Home sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'AURa HOME SERVICE',
      description:
        'Instalasi AC, listrik, pipa, perbaikan elektronik, cuci AC, cleaning service, hingga perawatan perabot rumah Anda.',
    },
    {
      icon: <Work sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'AURa JASA',
      description:
        'Layanan pengadaan barang & jasa, serta pengurusan dokumen resmi: KTP, KK, NPWP, izin usaha, NIB, PT, dan lainnya.',
    },
    {
      icon: <Payments sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'AURa MONEY',
      description:
        'Konsultan keuangan untuk pembiayaan, kredit kendaraan, serta solusi finansial yang tepat sesuai kebutuhan Anda.',
    },
    {
      icon: <Security sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Keamanan Terjamin',
      description:
        'Semua data dan transaksi dilindungi dengan sistem keamanan tinggi dan terpercaya.',
    },
    {
      icon: <FlashOn sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Cepat & Efisien',
      description:
        'Layanan AURa dirancang agar semua kebutuhan Anda terpenuhi dengan praktis, hemat waktu, dan tanpa ribet.',
    },
    {
      icon: <Insights sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Transparansi',
      description:
        'Proses jelas, transparan, dan tanpa biaya tersembunyi. Semua sesuai kesepakatan.',
    },
  ];


  const testimonials = [
    {
      name: 'Rina Marlina',
      role: 'Ibu Rumah Tangga',
      rating: 5,
      comment:
        'Puas banget pakai AURa HOME SERVICE. AC cepat dingin lagi dan rumah selalu bersih terawat.',
      avatar: '/avatars/rina.jpg',
    },
    {
      name: 'Andi Pratama',
      role: 'Pengusaha',
      rating: 5,
      comment:
        'AURa MONEY bantu saya mengatur pembiayaan usaha dan kredit kendaraan. Prosesnya transparan dan cepat.',
      avatar: '/avatars/andi.jpg',
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Freelancer',
      rating: 5,
      comment:
        'Lewat AURa JASA, saya bisa mengurus dokumen pribadi seperti NPWP dan NIB tanpa ribet. Sangat membantu!',
      avatar: '/avatars/siti.jpg',
    },
    {
      name: 'Bambang Wijaya',
      role: 'Project Manager',
      rating: 5,
      comment:
        'Renovasi kantor dengan AURa PROJECT hasilnya memuaskan. Timnya rapi, profesional, dan tepat waktu.',
      avatar: '/avatars/bambang.jpg',
    },
    {
      name: 'Maya Puspita',
      role: 'Mahasiswa',
      rating: 5,
      comment:
        'Senang banget, satu tempat bisa untuk berbagai kebutuhan. Dari bersih-bersih rumah sampai urus dokumen.',
      avatar: '/avatars/maya.jpg',
    },
    {
      name: 'Dewi Lestari',
      role: 'Karyawan Swasta',
      rating: 5,
      comment:
        'Layanan AURa lengkap banget. Semua kebutuhan saya ada, praktis dan terpercaya!',
      avatar: '/avatars/dewi.jpg',
    },
  ];


  const stats = [
    { label: 'Pengguna Aktif', value: '120K+' },
    { label: 'Transaksi Bulanan', value: '5M+' },
    { label: 'Tenaga Profesional', value: '10K+' },
    { label: 'Kepuasan Pengguna', value: '95%' },
  ];

  const useCountUp = (targetValue: string, duration = 2000) => {
    const [count, setCount] = useState(0);

    // Ambil angka dari string (misal "120K+" → 120, "95%" → 95)
    const numericValue = parseInt(targetValue.replace(/\D/g, ''), 10) || 0;

    useEffect(() => {
      let start: number | null = null;
      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        setCount(Math.floor(progress * numericValue));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    }, [numericValue, duration]);

    return count.toLocaleString() + targetValue.replace(/[0-9]/g, '');
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Box

        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: 'url("/hero_aura2.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.6)', // transparan gelap
            zIndex: 1,
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ mb: 3 }}>

                <Typography
                  variant="h1"
                  sx={{
                    mb: 3,
                    background: 'linear-gradient(45deg, #ffffff 30%, #9000ffff 90%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Hidup Lebih Mudah, Aman, dan Terpercaya
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7 }}>
                  AURa adalah nama yang membawa keberuntungan dan kemajuan dalam setiap layanan kami
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    size="large"
                    sx={{ py: 2, px: 4 }}
                    component={Link}
                    href="/feature"
                  >
                    Jelajahi Layanan Kami
                  </Button>
                  <a
                    href="https://www.youtube.com/watch?v=LQpf6JkhiJY"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outlined"
                      size="large"
                      sx={{ py: 2, px: 4, borderColor: 'primary.main', color: 'primary.main' }}
                    >
                      Watch AURa
                    </Button>
                  </a>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {stats.map((stat, index) => {
            const animatedValue = useCountUp(stat.value, 2500); // durasi 2.5s
            return (
              <Grid item xs={6} md={3} key={index}>
                <Paper
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
                    border: '1px solid #333',
                  }}
                >
                  <Typography variant="h3" color="primary.main" sx={{ mb: 1 }}>
                    {animatedValue}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>

      {/* Features Section */}
      <Box sx={{ py: 8, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" sx={{ mb: 2, color: 'black' }}>
            Kenapa Memilih AURa?
          </Typography>
          <Typography variant="h6" align="center" color="text.paper" sx={{ mb: 6, color: 'black' }}>
            Satu solusi terpadu untuk kebutuhan rumah, proyek, jasa, dan finansial Anda.
          </Typography>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card sx={{ height: '100%', p: 2 }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                    <Typography variant="h5" sx={{ mb: 2 }}>
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>


              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>


      {/* Testimonials Section */}
      <Container maxWidth="lg" sx={{ py: 8, }}>
        <Typography variant="h2" align="center" sx={{ mb: 2, color: 'black' }}>
          Apa Kata Pengguna Kami
        </Typography>
        <Typography variant="h6" align="center" color="black" sx={{ mb: 6 }}>
          Ribuan pelanggan puas merasakan layanan AURa yang profesional, cepat, dan terpercaya.
        </Typography>

        {/* Carousel Container */}
        <Box sx={{ position: 'relative', overflow: 'hidden', mx: { xs: 2, md: 0 } }}>
          {/* Navigation Arrows */}
          <IconButton
            onClick={prevSlide}
            sx={{
              position: 'absolute',
              left: { xs: -10, md: -20 },
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              bgcolor: 'background.paper',
              border: '1px solid #333',
              width: { xs: 36, md: 48 },
              height: { xs: 36, md: 48 },
              '&:hover': { bgcolor: 'primary.main', color: 'black' },
            }}
          >
            <ArrowBackIos sx={{ fontSize: { xs: 16, md: 20 } }} />
          </IconButton>

          <IconButton
            onClick={nextSlide}
            sx={{
              position: 'absolute',
              right: { xs: -10, md: -20 },
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              bgcolor: 'background.paper',
              border: '1px solid #333',
              width: { xs: 36, md: 48 },
              height: { xs: 36, md: 48 },
              '&:hover': { bgcolor: 'primary.main', color: 'black' },
            }}
          >
            <ArrowForwardIos sx={{ fontSize: { xs: 16, md: 20 } }} />
          </IconButton>

          {/* Carousel Track */}
          <Box
            sx={{
              display: 'flex',
              transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: `translateX(-${currentSlide * (100 / cardsPerView)}%)`,
            }}
          >
            {testimonials.map((testimonial, index) => (
              <Box
                key={index}
                sx={{
                  minWidth: `${100 / cardsPerView}%`,
                  px: { xs: 1, md: 2 },
                }}
              >
                <Card sx={{
                  height: { xs: 'auto', md: '300px' },
                  minHeight: { xs: '280px', md: 'auto' }
                }}>
                  <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                    <Box sx={{ display: 'flex', mb: 2 }}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} sx={{ color: '#ffd700', fontSize: { xs: 18, md: 20 } }} />
                      ))}
                    </Box>
                    <Typography
                      sx={{
                        mb: 3,
                        fontStyle: 'italic',
                        fontSize: { xs: '0.9rem', md: '1rem' },
                        lineHeight: { xs: 1.4, md: 1.6 }
                      }}
                    >
                      "{testimonial.comment}"
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 'auto' }}>
                      <Avatar sx={{
                        bgcolor: 'primary.main',
                        width: { xs: 36, md: 40 },
                        height: { xs: 36, md: 40 },
                        fontSize: { xs: '1rem', md: '1.2rem' }
                      }}>
                        {testimonial.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography
                          variant="subtitle1"
                          sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}
                        >
                          {testimonial.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}
                        >
                          {testimonial.role}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>

          {/* Dots Indicator */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 1 }}>
            {Array.from({ length: Math.max(1, testimonials.length - cardsPerView + 1) }).map((_, index) => (
              <Box
                key={index}
                onClick={() => setCurrentSlide(index)}
                sx={{
                  width: { xs: 8, md: 12 },
                  height: { xs: 8, md: 12 },
                  borderRadius: '50%',
                  bgcolor: currentSlide === index ? 'primary.main' : 'rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': { bgcolor: 'primary.main' },
                }}
              />
            ))}
          </Box>
        </Box>
      </Container>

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
              Siap Mulai dengan AURa?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, color: 'rgba(0,0,0,0.7)' }}>
              Jadikan hidup lebih mudah dengan layanan all-in-one dari AURa.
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
                Get Started Free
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

export default HomePage;