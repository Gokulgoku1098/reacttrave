import React, { useState, useEffect } from 'react'
import { getlist, updlist } from './service/allAPI'
import {
  AppBar, Toolbar, Typography, Button, Box,
  TextField, Card, CardContent, Stack,
  FormControl, InputLabel, Select, MenuItem
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import commonAPI from './service/commanAPI'
import BASEURL from './service/serverURL'

export default function Travelbuc() {
  const [travelList, setTravelList] = useState([])
  const [place, setPlace] = useState('')
  const [date, setDate] = useState('')
  const [notes, setNotes] = useState('Planned')
  const [editItem, setEditItem] = useState(null)

  const navigate = useNavigate()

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

  const handleAdd = async () => {
    if (!place.trim()) return
    const newItem = { place, date, notes }

    try {
      if (editItem) {
        await updlist(editItem.id, newItem)
        setTravelList(travelList.map(item =>
          item.id === editItem.id ? { ...item, ...newItem } : item
        ))
        setEditItem(null)
      } else {
        const res = await commonAPI("POST", `${BASEURL}/travelList`, newItem)
        setTravelList([...travelList, res])
      }

      setPlace('')
      setDate('')
      setNotes('Planned')
    } catch (err) {
      console.error('Error saving data:', err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await commonAPI("DELETE", `${BASEURL}/travelList/${id}`)
      setTravelList(travelList.filter(item => item.id !== id))
    } catch (err) {
      console.error('Error deleting item:', err)
    }
  }

  const handleEdit = (item) => {
    setPlace(item.place)
    setDate(item.date)
    setNotes(item.notes)
    setEditItem(item)
  }

  return (
    <Box
      sx={{
        flexGrow: 1,
        backgroundImage: `url("https://images.pexels.com/photos/3408353/pexels-photo-3408353.jpeg")`,
        backgroundSize: 'cover',
        minHeight: '100vh',
        backgroundPosition: 'center',
      }}
    >
      <AppBar position="static" sx={{ bgcolor: "#1565c0" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Travel Bucket List
          </Typography>
          <Button color="inherit" onClick={() => navigate('/')}>Home</Button>
          <Button color="inherit" onClick={() => navigate('/travelbuc')}>Bucket List</Button>
          <Button color="inherit" onClick={() => navigate('/visited')}>Visited</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 5, mb: 4 }}>
        <Typography variant="h4" color="white" sx={{ mb: 2, textShadow: '1px 1px 2px black' }}>
          Add Your Travel Plans
        </Typography>

        <Stack spacing={2} sx={{ width: 300 }}>
          <TextField
            label="Place"
            variant="outlined"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          />
          <TextField
            label="Date"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={notes}
              label="Status"
              onChange={(e) => setNotes(e.target.value)}
            >
              <MenuItem value="Planned">Planned</MenuItem>
              <MenuItem value="Visited">Visited</MenuItem>
            </Select>
          </FormControl>

          <Button variant="contained" onClick={handleAdd}>
            {editItem ? 'Update' : 'Add'}
          </Button>
        </Stack>
      </Box>

      <Stack spacing={2} sx={{ alignItems: 'center', pb: 5 }}>
        {travelList.length === 0 ? (
          <Typography variant="h6" color="white">No places added yet.</Typography>
        ) : (
          travelList
            .filter((item) => item && item.notes === 'Planned')
            .map((item) => (
              <Card
                key={item.id}
                sx={{
                  width: 320,
                  bgcolor: '#e3f2fd',
                  borderRadius: 3,
                  boxShadow: 5,
                  border: '2px solid #1565c0',
                }}
              >
                <CardContent>
                  <Typography variant="h6">{item.place}</Typography>
                  <Typography color="text.secondary">{item.date}</Typography>
                  <Typography variant="body2">{item.notes}</Typography>

                  <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between' }}>
                    <Button size="small" variant="outlined" onClick={() => handleEdit(item)}>Edit</Button>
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
