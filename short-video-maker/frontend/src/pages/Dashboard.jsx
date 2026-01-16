import React, { useState, useEffect } from 'react'
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  LinearProgress,
  Box,
  TextField
} from '@mui/material'
import { toast } from 'react-toastify'
import apiService from '../api'

function Dashboard() {
  const [health, setHealth] = useState(null)
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    checkHealth()
  }, [])

  const checkHealth = async () => {
    try {
      const response = await apiService.healthCheck()
      setHealth(response.data)
    } catch (error) {
      toast.error('Backend is not responding')
    }
  }

  const quickGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    setLoading(true)
    try {
      // 1. Generate script
      const scriptRes = await apiService.generateScript({ prompt })
      toast.success('Script generated!')
      
      // 2. Get voices
      const voicesRes = await apiService.getVoices()
      const voiceId = voicesRes.data.data.voices[0].voice_id
      
      // 3. Generate audio for first scene
      const firstScene = scriptRes.data.data.scenes[0]
      await apiService.generateAudio({
        text: firstScene.narration,
        voice_id: voiceId
      })
      toast.success('Audio generated!')
      
      // 4. Generate visual
      await apiService.generateVisual({
        prompt: firstScene.visual_prompts[0],
        style: 'cinematic_3d'
      })
      toast.success('Visual generated!')

      toast.success('Quick video workflow completed!')
    } catch (error) {
      toast.error('Error in quick generation')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Box sx={{ mb: 4, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          API Status: {health ? '✅ Running' : '❌ Down'}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Backend: http://localhost:8000
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Video Creation
              </Typography>
              <TextField
                fullWidth
                label="Enter your idea"
                variant="outlined"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., Motivational story about success"
                sx={{ mb: 2 }}
              />
              {loading && <LinearProgress sx={{ mb: 2 }} />}
            </CardContent>
            <CardActions>
              <Button 
                variant="contained" 
                onClick={quickGenerate}
                disabled={loading}
              >
                Generate Video
              </Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Features
              </Typography>
              <ul>
                <li>🤖 AI Script Generation</li>
                <li>🎵 Text-to-Speech Audio</li>
                <li>🎨 AI Visual Generation</li>
                <li>🎬 Video Assembly</li>
                <li>📱 Social Media Posting</li>
              </ul>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}

export default Dashboard