import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  CssBaseline
} from '@mui/material'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Import pages
import ScriptGenerator from './pages/ScriptGenerator'
import AudioGenerator from './pages/AudioGenerator'
import VisualGenerator from './pages/VisualGenerator'
import VideoStatus from './pages/VideoStatus'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <Router>
      <CssBaseline />
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            🎬 Short Video Maker
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button color="inherit" component={Link} to="/">Dashboard</Button>
            <Button color="inherit" component={Link} to="/script">Script</Button>
            <Button color="inherit" component={Link} to="/audio">Voice</Button>
            <Button color="inherit" component={Link} to="/visual">Style</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/script" element={<ScriptGenerator />} />
          <Route path="/audio" element={<AudioGenerator />} />
          <Route path="/visual" element={<VisualGenerator />} />
          <Route path="/video/status" element={<VideoStatus />} />
        </Routes>
      </Container>

      <ToastContainer position="bottom-right" />
    </Router>
  )
}

export default App