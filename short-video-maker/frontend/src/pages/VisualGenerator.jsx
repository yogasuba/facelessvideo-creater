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
  Chip,
  RadioGroup,
  FormControlLabel,
  Radio,
  ToggleButton,
  ToggleButtonGroup
} from '@mui/material'
import { 
  Palette as PaletteIcon,
  AspectRatio as AspectRatioIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material'
import { toast } from 'react-toastify'
import { useNavigate, useLocation } from 'react-router-dom'
import apiService from '../api'

function VisualGenerator() {
  const [styles, setStyles] = useState([])
  const [aspectRatios, setAspectRatios] = useState([])
  const [selectedStyle, setSelectedStyle] = useState('')
  const [selectedAspectRatio, setSelectedAspectRatio] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    loadConfig()
  }, [])

  const loadConfig = async () => {
    try {
      const [stylesRes, ratiosRes] = await Promise.all([
        apiService.getStyles(),
        apiService.getAspectRatios()
      ])
      setStyles(stylesRes.data.data.styles)
      setAspectRatios(ratiosRes.data.data.aspect_ratios)
      
      // Set defaults
      if (stylesRes.data.data.styles.length > 0) {
        setSelectedStyle(stylesRes.data.data.styles[0].id)
      }
      if (ratiosRes.data.data.aspect_ratios.length > 0) {
        setSelectedAspectRatio(ratiosRes.data.data.aspect_ratios[0].id)
      }
    } catch (error) {
      toast.error('Failed to load configuration')
    }
  }

  const handleStyleSelect = (styleId) => {
    setSelectedStyle(styleId)
  }

  const handleAspectRatioSelect = (ratioId) => {
    setSelectedAspectRatio(ratioId)
  }

  const createVideo = async () => {
    if (!selectedStyle || !selectedAspectRatio) {
      toast.error('Please select both style and aspect ratio')
      return
    }

    // Get script and voice from previous steps (in real app, you would have these in state/context)
    const scriptId = 'temp_script_id'  // In real app, get from context
    const voiceId = 'temp_voice_id'    // In real app, get from context
    
    try {
      const response = await apiService.createVideo({
        script_id: scriptId,
        voice_id: voiceId,
        style_id: selectedStyle,
        aspect_ratio: selectedAspectRatio
      })
      
      toast.success('Video creation started!')
      navigate('/video/status', { 
        state: { 
          videoId: response.data.data.video_id,
          style: styles.find(s => s.id === selectedStyle)?.name,
          aspectRatio: selectedAspectRatio
        }
      })
    } catch (error) {
      toast.error('Failed to create video')
    }
  }

  // Style icons mapping
  const styleIcons = {
    default: '🎨',
    pixar_art: '🧸',
    anime: '🌸',
    comic: '💥',
    lego: '🧱',
    cinematic: '🎬'
  }

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom sx={{ mt: 3 }}>
        Choose an Image Style
      </Typography>
      <Typography variant="body1" color="textSecondary" gutterBottom>
        Select the style for your content's images
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        {/* Style Selection */}
        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
          Image Style
        </Typography>
        
        <RadioGroup value={selectedStyle} sx={{ mb: 4 }}>
          <Grid container spacing={2}>
            {styles.map((style) => (
              <Grid item xs={6} sm={4} key={style.id}>
                <Card 
                  variant="outlined"
                  sx={{ 
                    cursor: 'pointer',
                    borderColor: selectedStyle === style.id ? 'primary.main' : 'divider',
                    '&:hover': { borderColor: 'primary.light' }
                  }}
                  onClick={() => handleStyleSelect(style.id)}
                >
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Box sx={{ fontSize: '2.5rem', mb: 1 }}>
                      {styleIcons[style.id] || '🎨'}
                    </Box>
                    <Typography variant="subtitle1" gutterBottom>
                      {style.name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {style.description}
                    </Typography>
                    <FormControlLabel
                      value={style.id}
                      control={<Radio sx={{ display: 'none' }} />}
                      label=""
                    />
                    {selectedStyle === style.id && (
                      <Chip
                        icon={<CheckCircleIcon />}
                        label="Selected"
                        color="primary"
                        size="small"
                        sx={{ mt: 1 }}
                      />
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </RadioGroup>

        {/* Aspect Ratio Selection */}
        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
          Aspect Ratio
        </Typography>
        
        <ToggleButtonGroup
          value={selectedAspectRatio}
          exclusive
          onChange={(e, value) => value && handleAspectRatioSelect(value)}
          sx={{ mb: 4 }}
        >
          {aspectRatios.map((ratio) => (
            <ToggleButton key={ratio.id} value={ratio.id}>
              <Box sx={{ textAlign: 'center' }}>
                <AspectRatioIcon sx={{ mb: 1 }} />
                <Typography variant="body2">
                  {ratio.name}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {ratio.description}
                </Typography>
              </Box>
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        {/* Create Video Button */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/audio')}
          >
            Back to Voice Selection
          </Button>
          
          <Button
            variant="contained"
            size="large"
            onClick={createVideo}
            sx={{ 
              px: 4,
              py: 1.5,
              fontSize: '1.1rem'
            }}
          >
            Create my video
          </Button>
        </Box>
      </Paper>

      {/* Preview Section */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Preview Settings
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="subtitle2" gutterBottom>
                  Selected Style
                </Typography>
                {selectedStyle && (
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ fontSize: '2rem', mr: 2 }}>
                      {styleIcons[selectedStyle] || '🎨'}
                    </Box>
                    <Box>
                      <Typography variant="body1">
                        {styles.find(s => s.id === selectedStyle)?.name || 'None'}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {styles.find(s => s.id === selectedStyle)?.description || ''}
                      </Typography>
                    </Box>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="subtitle2" gutterBottom>
                  Selected Aspect Ratio
                </Typography>
                {selectedAspectRatio && (
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <AspectRatioIcon sx={{ fontSize: '2rem', mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="body1">
                        {selectedAspectRatio}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {aspectRatios.find(r => r.id === selectedAspectRatio)?.description || ''}
                      </Typography>
                    </Box>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  )
}

export default VisualGenerator