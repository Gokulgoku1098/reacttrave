import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import bgImage from "./assets/travelbuckk.png";
import { useNavigate } from 'react-router-dom'


export default function Home() {
   const navigate = useNavigate();
  return (
    <>
      
      <Box sx={{ flexGrow: 1 }}>
         <AppBar position="static" sx={{ bgcolor: "#1565c0" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
             Travel Bucket List
          </Typography>
          <Button color="inherit" onClick={() => navigate("/")}>
            Home
          </Button>
          <Button color="inherit" onClick={() => navigate("/travelbuc")}>
            Bucket List
          </Button>
          <Button color="inherit" onClick={() => navigate("/visited")}>
            Visited
          </Button>
        </Toolbar>
      </AppBar>
      </Box>

     
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
           height: '100vh',
          width: '100%',
          px: 2, 
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          sx={{
            color: 'purple',
            fontWeight: 'bold',
            mb: 2,
            fontSize: { xs: '2rem', sm: '3rem', md: '4rem' }, 
          }}
        >
          Welcome to Your Travel Bucket List
        </Typography>

        <Typography
          variant="h6"
          component="p"
          sx={{
            color: 'black',
            mb: 4,
            fontSize: { xs: '1rem', sm: '1.2rem', md: '1.5rem' },
            maxWidth: 600,
          }}
        >
          Plan your dream destinations, track your trips, and never forget your achievements.
        </Typography>

        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/travelbuc')}
          sx={{
            px: 4,
            py: 1.5,
            fontSize: { xs: '0.9rem', sm: '1rem', md: '1.2rem' },
          }}
        >
          Get Started
        </Button>
      </Box>
    </>
  )
}
