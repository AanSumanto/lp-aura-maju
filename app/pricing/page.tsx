'use client';
import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Switch,
  FormControlLabel,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  CheckCircle,
  Star,
  TrendingUp,
  Support,
  Security,
  ExpandMore,
  Close,
} from '@mui/icons-material';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const PricingPage = () => {
  const [isYearly, setIsYearly] = useState(false);

  // Added pricing for Copy-Trading/MAM model
  const pricingPlans = [
    {
      name: 'Starter',
      price: { monthly: 49, yearly: 39 },
      popular: false,
      description: 'Perfect for beginners getting started with automated trading',
      features: [
        'Basic AI trading algorithms',
        'Up to $10,000 trading capital',
        '3 trading pairs',
        'Basic technical indicators',
        'Email support',
        'Mobile app access',
        'Basic risk management',
        '24/7 monitoring',
      ],
      limitations: [
        'Limited to spot trading',
        'No advanced strategies',
      ],
    },
    {
      name: 'Professional',
      price: { monthly: 149, yearly: 119 },
      popular: true,
      description: 'Advanced features for serious traders and growing portfolios',
      features: [
        'Advanced AI algorithms',
        'Up to $100,000 trading capital',
        '10 trading pairs',
        '50+ technical indicators',
        'Priority support',
        'Mobile + desktop apps',
        'Advanced risk management',
        'Custom strategies',
        'Futures trading',
        'Portfolio rebalancing',
        'Advanced analytics',
        'Backtesting tools',
      ],
      limitations: [],
    },
    {
      name: 'Enterprise',
      price: { monthly: 499, yearly: 399 },
      popular: false,
      description: 'Comprehensive solution for institutional traders and fund managers',
      features: [
        'Premium AI algorithms',
        'Unlimited trading capital',
        'Unlimited trading pairs',
        'Custom indicators',
        'Dedicated account manager',
        'All platform access',
        'Enterprise-grade security',
        'White-label options',
        'API access',
        'Multi-exchange arbitrage',
        'Institutional reporting',
        'Custom integrations',
        'SLA guarantee',
        'On-site training',
      ],
      limitations: [],
    },
    {
      name: 'Copy-Trading (MAM)',
      price: { monthly: 0, yearly: 0 },
      popular: false,
      description: 'Profit-sharing model where funds remain in your own broker account',
      features: [
        'Funds remain in your broker account',
        'EA trades automatically via API/MAM',
        'Performance fee only on profit (e.g. 20-30%)',
        'Full transparency and withdrawal anytime',
        'No fixed subscription fee',
      ],
      limitations: [],
    },
  ];

  const faqs = [
    {
      question: 'Apakah ada free trial?',
      answer: 'Ya, semua paket dilengkapi dengan free trial 7 hari. Tidak perlu kartu kredit untuk memulai.',
    },
    {
      question: 'Bagaimana cara kerja robot trading?',
      answer: 'Robot trading menggunakan algoritma AI untuk menganalisis pasar 24/7, mengidentifikasi peluang trading, dan mengeksekusi transaksi secara otomatis berdasarkan strategi yang telah ditentukan.',
    },
    {
      question: 'Apakah dana saya aman?',
      answer: 'Ya, dana Anda tetap berada di akun broker Anda. Kami hanya mengakses API trading, tanpa bisa menarik dana. Untuk model MAM/copy-trading, akun tetap atas nama Anda.',
    },
    {
      question: 'Berapa minimum deposit untuk memulai?',
      answer: 'Minimum deposit tergantung pada paket yang dipilih. Untuk paket Starter minimum $1,000, Professional $5,000, Enterprise $25,000. Untuk model Copy-Trading/MAM minimum $1,000.',
    },
    {
      question: 'Bisakah saya cancel subscription kapan saja?',
      answer: 'Tentu saja! Anda dapat cancel subscription kapan saja tanpa penalty. Layanan akan tetap aktif hingga akhir periode billing.',
    },
    {
      question: 'Exchange mana saja yang didukung?',
      answer: 'Kami mendukung broker populer dan akan menyesuaikan dengan kebutuhan client. EA kompatibel untuk XAUUSD dan pair lain yang kami kembangkan.',
    },
  ];

  const getPrice = (plan) => {
    if (plan.name === 'Copy-Trading (MAM)') return 'Profit Share';
    return isYearly ? plan.price.yearly : plan.price.monthly;
  };

  const getSavings = (plan) => {
    if (plan.name === 'Copy-Trading (MAM)') return 0;
    const monthlyCost = plan.price.monthly * 12;
    const yearlyCost = plan.price.yearly * 12;
    return monthlyCost - yearlyCost;
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Box
        sx={{
          pt: 12,
          pb: 8,
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Chip
              label="💰 Simple, Transparent Pricing"
              variant="outlined"
              sx={{
                color: 'primary.main',
                borderColor: 'primary.main',
                mb: 3,
              }}
            />
            <Typography
              variant="h1"
              sx={{
                mb: 3,
                background: 'linear-gradient(45deg, #ffffff 30%, #00ff88 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Choose Your Plan
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Start with our free trial and scale as you grow. No hidden fees, cancel anytime.
            </Typography>
          </Box>

          {/* Billing Toggle */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
            <Paper sx={{ p: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography color={!isYearly ? 'primary.main' : 'text.secondary'}>
                Monthly
              </Typography>
              <Switch
                checked={isYearly}
                onChange={(e) => setIsYearly(e.target.checked)}
                color="primary"
              />
              <Typography color={isYearly ? 'primary.main' : 'text.secondary'}>
                Yearly
              </Typography>
              {isYearly && (
                <Chip
                  label="Save 20%"
                  color="primary"
                  size="small"
                />
              )}
            </Paper>
          </Box>
        </Container>
      </Box>

      {/* Pricing Cards */}
      <Container maxWidth="lg" sx={{ py: 8, mt: -4 }}>
        <Grid container spacing={4}>
          {pricingPlans.map((plan, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  position: 'relative',
                  border: plan.popular ? '2px solid #00ff88' : '1px solid #333',
                  transform: plan.popular ? 'scale(1.05)' : 'none',
                }}
              >
                {plan.popular && (
                  <Chip
                    label="Most Popular"
                    color="primary"
                    sx={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                    }}
                  />
                )}

                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Typography variant="h4" sx={{ mb: 1 }}>
                      {plan.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      {plan.description}
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                      <Typography
                        variant="h2"
                        color="primary.main"
                        sx={{ display: 'inline' }}
                      >
                        ${getPrice(plan)}
                      </Typography>
                      <Typography variant="h6" sx={{ display: 'inline' }}>
                        /{isYearly ? 'year' : 'month'}
                      </Typography>
                    </Box>

                    {isYearly && (
                      <Typography variant="body2" color="primary.main">
                        Save ${getSavings(plan)} per year
                      </Typography>
                    )}
                  </Box>

                  <Button
                    variant={plan.popular ? 'contained' : 'outlined'}
                    fullWidth
                    size="large"
                    sx={{ mb: 3 }}
                  >
                    Start Free Trial
                  </Button>

                  <List>
                    {plan.features.map((feature, idx) => (
                      <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckCircle sx={{ color: 'primary.main', fontSize: 18 }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={feature}
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                    ))}
                    {plan.limitations.map((limitation, idx) => (
                      <ListItem key={`limit-${idx}`} sx={{ py: 0.5, px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <Close sx={{ color: 'text.secondary', fontSize: 18 }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={limitation}
                          primaryTypographyProps={{
                            variant: 'body2',
                            color: 'text.secondary',
                            sx: { textDecoration: 'line-through' }
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Feature Comparison */}
      <Box sx={{ py: 8, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" sx={{ mb: 6 }}>
            Compare Plans
          </Typography>

          <Paper sx={{ overflow: 'hidden' }}>
            <Box sx={{ overflowX: 'auto' }}>
              <Box sx={{ minWidth: 800 }}>
                {/* Table content would go here for detailed comparison */}
                <Box sx={{ p: 4, textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Need a detailed comparison?
                  </Typography>
                  <Button variant="outlined" color="primary">
                    View Full Comparison Table
                  </Button>
                </Box>
              </Box>
            </Box>
          </Paper>
        </Container>
      </Box>

      {/* FAQ Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h2" align="center" sx={{ mb: 6 }}>
          Frequently Asked Questions
        </Typography>

        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          {faqs.map((faq, index) => (
            <Accordion key={index} sx={{ mb: 1 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography color="text.secondary">
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>

      {/* Money Back Guarantee */}
      <Box sx={{ py: 6, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Security sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
            <Typography variant="h4" sx={{ mb: 2 }}>
              30-Day Money Back Guarantee
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Try our platform risk-free. If you're not completely satisfied within 30 days,
              we'll refund your subscription fee, no questions asked.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 8,
          background: 'linear-gradient(45deg, #00ff88 30%, #00cc6a 90%)',
          color: 'black',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h2" sx={{ mb: 2, color: 'black' }}>
              Start Your Trading Journey Today
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, color: 'rgba(0,0,0,0.7)' }}>
              Join thousands of successful traders. Start your free trial now.
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<TrendingUp />}
              sx={{
                py: 2,
                px: 4,
                bgcolor: 'black',
                color: 'primary.secondary',
                '&:hover': { bgcolor: '#333' },
              }}
            >
              Start Free Trial
            </Button>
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

export default PricingPage;

