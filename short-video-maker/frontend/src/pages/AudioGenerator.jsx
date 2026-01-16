import React, { useState, useEffect } from 'react'
import {
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Avatar,
  Chip,
  Radio,
  RadioGroup,
  FormControlLabel
} from '@mui/material'
import { 
  VolumeUp as VolumeUpIcon,
  PlayArrow as PlayArrowIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import apiService from '../api'

function AudioGenerator() {
  const [voices, setVoices] = useState([])
  const [selectedVoice, setSelectedVoice] = useState('')
  const [previewPlaying, setPreviewPlaying] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    loadVoices()
  }, [])

  const loadVoices = async () => {
    try {
      const response = await apiService.getVoices()
      setVoices(response.data.data.voices)
      if (response.data.data.voices.length > 0) {
        setSelectedVoice(response.data.data.voices[0].id)
      }
    } catch (error) {
      toast.error('Failed to load voices')
    }
  }

  const playPreview = (voiceId) => {
    setPreviewPlaying(voiceId)
    // Simulate playing audio
    setTimeout(() => {
      setPreviewPlaying(null)
      toast.info(`Playing preview for selected voice`)
    }, 2000)
  }

  const handleVoiceSelect = (voiceId) => {
    setSelectedVoice(voiceId)
  }

  const handleContinue = () => {
    if (!selectedVoice) {
      toast.error('Please select a voice')
      return
    }
    toast.success(`Voice selected: ${voices.find(v => v.id === selectedVoice)?.name}`)
    navigate('/visual')
  }

  // Voice colors for avatars
  const voiceColors = {
    radiant_girl: '#FF6B6B',
    magnetic_man: '#4ECDC4',
    compelling_lady1: '#FFD166',
    expressive_narrator: '#06D6A0',
    trustworthy_man: '#118AB2',
    graceful_lady: '#EF476F',
    aussie_bloke: '#FF9A76',
    whispering_girl: '#9D65C9',
    diligent_man: '#2A9D8F',
    gentle_man: '#E76F51'
  }

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom sx={{ mt: 3 }}>
        Choose a Voice
      </Typography>
      <Typography variant="body1" color="textSecondary" gutterBottom>
        Select the perfect voice for your content
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <RadioGroup value={selectedVoice} sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            {voices.map((voice) => (
              <Grid item xs={12} sm={6} key={voice.id}>
                <Card 
                  variant="outlined"
                  sx={{ 
                    cursor: 'pointer',
                    borderColor: selectedVoice === voice.id ? 'primary.main' : 'divider',
                    '&:hover': { borderColor: 'primary.light' }
                  }}
                  onClick={() => handleVoiceSelect(voice.id)}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Avatar 
                        sx={{ 
                          bgcolor: voiceColors[voice.id] || '#666',
                          mr: 2,
                          width: 40,
                          height: 40
                        }}
                      >
                        <VolumeUpIcon />
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="subtitle1">
                          {voice.name}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {voice.description}
                        </Typography>
                      </Box>
                      <FormControlLabel
                        value={voice.id}
                        control={<Radio />}
                        label=""
                        sx={{ m: 0 }}
                      />
                    </Box>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                      <Button
                        size="small"
                        startIcon={previewPlaying === voice.id ? null : <PlayArrowIcon />}
                        onClick={(e) => {
                          e.stopPropagation()
                          playPreview(voice.id)
                        }}
                        disabled={previewPlaying !== null}
                      >
                        {previewPlaying === voice.id ? 'Playing...' : 'Preview'}
                      </Button>
                      
                      {selectedVoice === voice.id && (
                        <Chip
                          icon={<CheckCircleIcon />}
                          label="Selected"
                          color="primary"
                          size="small"
                        />
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </RadioGroup>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/script')}
          >
            Back to Script
          </Button>
          
          <Box>
            <Button
              variant="contained"
              onClick={handleContinue}
              sx={{ mr: 1 }}
            >
              Choose an Image Style
            </Button>
            <Button
              variant="outlined"
              onClick={() => {
                if (selectedVoice) {
                  toast.success(`Voice saved: ${voices.find(v => v.id === selectedVoice)?.name}`)
                }
              }}
            >
              Save Selection
            </Button>
          </Box>
        </Box>
      </Paper>

      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="body2" color="textSecondary">
          Tip: Listen to previews to find the voice that best matches your content's tone
        </Typography>
      </Box>
    </Container>
  )
}

export default AudioGenerator