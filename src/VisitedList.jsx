
import React, { useState, useEffect } from 'react'
import { getlist } from './service/allAPI'
import {
  AppBar, Toolbar, Typography, Button, Box,
  Card, CardContent, Stack
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import commonAPI from './service/commanAPI'
import BASEURL from './service/serverURL'

export default function VisitedList() {
  const [travelList, setTravelList] = useState([])
  const navigate = useNavigate()


  const handleDelete = async (id) => {
    try {
      await commonAPI("DELETE", `${BASEURL}/travelList/${id}`)
      setTravelList(travelList.filter(item => item.id !== id))
    } catch (err) {
      console.error('Error deleting item:', err)
    }
  }


  const fetchList = async () => {
    try {
      const result = await getlist()   
      setTravelList(result || [])
    } catch (err) {
      console.error('Error fetching list:', err)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  const visitedPlaces = travelList.filter(
    (item) => item && item.notes === 'Visited'
  )

  return (
    <Box
      sx={{
        flexGrow: 1,
        backgroundImage: 'url("https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg")',
        backgroundSize: 'cover',
        minHeight: '100vh',
        backgroundPosition: 'center',
      }}
    >
      <AppBar position="static" sx={{ bgcolor: "#1565c0" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Visited Places
          </Typography>
          <Button color="inherit" onClick={() => navigate('/')}>Home</Button>
          <Button color="inherit" onClick={() => navigate('/travelbuc')}>Bucket List</Button>
          <Button color="inherit" onClick={() => navigate('/visited')}>Visited</Button>
        </Toolbar>
      </AppBar>

      <Stack spacing={2} sx={{ mt: 5, alignItems: 'center', pb: 5 }}>
        {visitedPlaces.length === 0 ? (
          <Typography variant="h6" color="white">
            No visited places yet.
          </Typography>
        ) : (
          visitedPlaces.map((item) => (
            <Card
              key={item.id}
              sx={{
                width: 320,
                bgcolor: '#e0ffe0',
                borderRadius: 3,
                border: '2px solid green',
                boxShadow: 3,
              }}
            >
              <CardContent>
                <Typography variant="h6">{item.place}</Typography>
                <Typography color="text.secondary">{item.date}</Typography>
                <Typography variant="body2">{item.notes}</Typography>
                <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between' }}>
                    <Button size="small" color="error" variant="outlined" onClick={() => handleDelete(item.id)}>Delete</Button>
                </Box>
              </CardContent>
            </Card>
          ))
        )}
      </Stack>
    </Box>
  )
}
