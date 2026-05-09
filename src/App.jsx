import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  CssBaseline,
  Drawer,
  Grid,
  IconButton,
  Stack,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
} from '@mui/material'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded'
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded'
import StarRoundedIcon from '@mui/icons-material/StarRounded'
import { useMemo, useState } from 'react'

const theme = createTheme({
  palette: {
    primary: { main: '#4285f4' },
    secondary: { main: '#7fc8a9' },
    background: { default: '#f9fcff' },
  },
  typography: {
    fontFamily: '"Nunito", "Segoe UI", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, lineHeight: 1.1 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: 'none' },
  },
  shape: { borderRadius: 20 },
})

const navLinks = ['Home', 'Gallery', 'Activities', 'Contact']

const features = [
  {
    icon: <AutoAwesomeRoundedIcon fontSize="large" />,
    title: 'Creative Learning',
    description:
      'Innovative curriculum that sparks curiosity and imagination in every classroom activity.',
    gradient: 'linear-gradient(135deg, #87CEEB 0%, #B4E7CE 100%)',
  },
  {
    icon: <PeopleAltRoundedIcon fontSize="large" />,
    title: 'Small Classes',
    description:
      'Personalized attention with a strong teacher-student connection for confident growth.',
    gradient: 'linear-gradient(135deg, #FFB6C1 0%, #DDA0DD 100%)',
  },
  {
    icon: <FavoriteRoundedIcon fontSize="large" />,
    title: 'Safe Environment',
    description:
      'A warm and nurturing school where every child feels valued, secure, and supported.',
    gradient: 'linear-gradient(135deg, #FFF9A6 0%, #FF9B9B 100%)',
  },
]

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const logoIcon = useMemo(
    () => (
      <Box
        sx={{
          width: 48,
          height: 48,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #87CEEB 0%, #B4E7CE 55%, #FFF9A6 100%)',
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 10px 22px rgba(66, 133, 244, 0.25)',
        }}
      >
        <AutoAwesomeRoundedIcon sx={{ color: 'white' }} />
      </Box>
    ),
    [],
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ bgcolor: 'background.default' }}>
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid rgba(0,0,0,0.08)',
            color: 'text.primary',
          }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ minHeight: 80 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flexGrow: 1 }}>
                {logoIcon}
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  Sunshine School
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
                {navLinks.map((link) => (
                  <Button key={link} color="inherit">
                    {link}
                  </Button>
                ))}
              </Stack>
              <IconButton
                aria-label="Open navigation menu"
                onClick={() => setMobileOpen(true)}
                sx={{ display: { xs: 'inline-flex', md: 'none' } }}
              >
                <MenuRoundedIcon />
              </IconButton>
            </Toolbar>
          </Container>
        </AppBar>

        <Drawer
          anchor="right"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          sx={{ display: { md: 'none' } }}
        >
          <Stack sx={{ width: 280, p: 2 }} spacing={1}>
            {navLinks.map((link) => (
              <Button key={link} onClick={() => setMobileOpen(false)} sx={{ justifyContent: 'start' }}>
                {link}
              </Button>
            ))}
          </Stack>
        </Drawer>

        <Box
          component="section"
          sx={{
            background:
              'radial-gradient(circle at 18% 18%, rgba(255,182,193,0.35), transparent 32%), radial-gradient(circle at 85% 80%, rgba(221,160,221,0.3), transparent 34%), linear-gradient(145deg, rgba(135,206,235,0.18) 0%, rgba(180,231,206,0.22) 50%, rgba(255,249,166,0.26) 100%)',
          }}
        >
          <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
            <Grid container spacing={6} alignItems="center">
              <Grid item xs={12} md={6}>
                <Stack spacing={3}>
                  <Box
                    sx={{
                      width: 'fit-content',
                      px: 2.5,
                      py: 1.25,
                      bgcolor: 'white',
                      borderRadius: 99,
                      boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <StarRoundedIcon color="primary" fontSize="small" />
                    <Typography fontWeight={700} color="primary.main">
                      Welcome to Sunshine School
                    </Typography>
                  </Box>
                  <Typography variant="h1" sx={{ fontSize: { xs: '2.4rem', md: '4rem' }, color: '#1d3557' }}>
                    Where Learning is an Adventure!
                  </Typography>
                  <Typography sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, color: 'rgba(15,23,42,0.8)' }}>
                    Join our vibrant community where every child&apos;s imagination soars,
                    friendships bloom, and dreams take flight.
                  </Typography>
                  <Box>
                    <Button
                      variant="contained"
                      size="large"
                      endIcon={<StarRoundedIcon />}
                      sx={{
                        px: 4,
                        py: 1.6,
                        borderRadius: 99,
                        background: 'linear-gradient(90deg, #87CEEB 0%, #7fc8a9 100%)',
                        boxShadow: '0 14px 28px rgba(127, 200, 169, 0.35)',
                      }}
                    >
                      Apply Now
                    </Button>
                  </Box>
                </Stack>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: 8,
                    border: '1px solid rgba(0,0,0,0.05)',
                    overflow: 'hidden',
                    bgcolor: '#eef8ff',
                  }}
                >
                  <Box sx={{ p: { xs: 3, md: 4 } }}>
                    <Stack spacing={2.5}>
                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <Box sx={{ flex: 1, borderRadius: 2, p: 2, bgcolor: '#ffb6c1' }}>
                          <Typography fontWeight={700}>Arts Studio</Typography>
                        </Box>
                        <Box sx={{ flex: 1, borderRadius: 2, p: 2, bgcolor: '#87CEEB' }}>
                          <Typography fontWeight={700}>Science Lab</Typography>
                        </Box>
                      </Box>
                      <Box sx={{ borderRadius: 2, p: 2.5, bgcolor: '#B4E7CE' }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <SchoolRoundedIcon />
                          <Typography fontWeight={700}>Modern Child-Friendly Campus</Typography>
                        </Stack>
                      </Box>
                      <Box sx={{ borderRadius: 2, p: 2, bgcolor: '#FFF9A6' }}>
                        <Typography>
                          Safe spaces, joyful classrooms, and play-first learning designed for happy growth.
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </Container>
        </Box>

        <Container maxWidth="lg" component="section" sx={{ py: { xs: 8, md: 10 } }}>
          <Typography
            variant="h2"
            align="center"
            sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, color: '#1d3557', mb: 6 }}
          >
            Why Choose Sunshine School?
          </Typography>
          <Grid container spacing={3}>
            {features.map((feature) => (
              <Grid item xs={12} md={4} key={feature.title}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: 4,
                    boxShadow: '0 12px 24px rgba(0,0,0,0.08)',
                    border: '1px solid rgba(0,0,0,0.05)',
                  }}
                >
                  <CardContent sx={{ p: 3.5 }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 2.5,
                        background: feature.gradient,
                        display: 'grid',
                        placeItems: 'center',
                        color: 'white',
                        mb: 2.5,
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" sx={{ mb: 1.2 }}>
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary">{feature.description}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>

        <Box
          component="footer"
          sx={{
            py: 6,
            background:
              'linear-gradient(145deg, rgba(135,206,235,0.22) 0%, rgba(180,231,206,0.2) 55%, rgba(255,249,166,0.28) 100%)',
            borderTop: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid item xs={12} md={4}>
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                  {logoIcon}
                  <Typography variant="h6" fontWeight={800}>
                    Sunshine School
                  </Typography>
                </Stack>
                <Typography color="text.secondary">
                  Nurturing young minds through joyful learning and creative exploration.
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="h6" sx={{ mb: 1.5 }}>
                  Quick Links
                </Typography>
                <Stack spacing={1}>
                  {navLinks.map((label) => (
                    <Typography key={label} color="text.secondary">
                      {label}
                    </Typography>
                  ))}
                </Stack>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="h6" sx={{ mb: 1.5 }}>
                  Get in Touch
                </Typography>
                <Stack spacing={1}>
                  <Typography color="text.secondary">123 Rainbow Avenue</Typography>
                  <Typography color="text.secondary">Sunshine City, SC 12345</Typography>
                  <Typography color="text.secondary">+1 (555) 123-4567</Typography>
                  <Typography color="text.secondary">hello@sunshine-school.com</Typography>
                </Stack>
              </Grid>
            </Grid>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1}
              justifyContent="space-between"
              sx={{ mt: 5, pt: 3, borderTop: '1px solid rgba(0,0,0,0.08)' }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography color="text.secondary">Made with</Typography>
                <FavoriteRoundedIcon sx={{ color: '#f87171' }} fontSize="small" />
                <Typography color="text.secondary">for happy learning</Typography>
              </Stack>
              <Typography color="text.secondary">© 2026 Sunshine School. All rights reserved.</Typography>
            </Stack>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default App
