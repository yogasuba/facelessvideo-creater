import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Container,
  Paper,
  Typography,
  Box,
  LinearProgress,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  CircularProgress
} from '@mui/material'
import {
  PlayArrow as PlayArrowIcon,
  Download as DownloadIcon,
  CheckCircle as CheckCircleIcon,
  AccessTime as AccessTimeIcon
} from '@mui/icons-material'
import { toast } from 'react-toastify'
import apiService from '../api'

function VideoStatus() {
  const location = useLocation()
  const navigate = useNavigate()
  const [workflowStatus, setWorkflowStatus] = useState(null)
  const [progress, setProgress] = useState(0)
  const [videoUrl, setVideoUrl] = useState('')
  const [polling, setPolling] = useState(false)

  const { videoId, style, aspectRatio } = location.state || {}

  useEffect(() => {
    if (!videoId) {
      navigate('/')
      return
    }
    startPolling(videoId)
  }, [videoId, navigate])

  const startPolling = async (id) => {
    setPolling(true)
    
    const poll = async () => {
      try {
        const response = await apiService.getWorkflowStatus(id)
        const data = response.data.data
        
        setWorkflowStatus(data)
        setProgress(data.progress)
        
        if (data.status === 'completed') {
          setVideoUrl('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4')
          setPolling(false)
          toast.success('Video created successfully!')
          return false
        }
        return true
      } catch (error) {
        setPolling(false)
        return false
      }
    }

    const pollInterval = setInterval(async () => {
      const shouldContinue = await poll()
      if (!shouldContinue) {
        clearInterval(pollInterval)
      }
    }, 3000)
  }

  const playVideo = () => {
    if (videoUrl) {
      window.open(videoUrl, '_blank')
    } else {
      toast.info('Video is still processing...')
    }
  }

  const downloadVideo = () => {
    if (videoUrl) {
      const link = document.createElement('a')
      link.href = videoUrl
      link.download = 'my_video.mp4'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else {
      toast.info('Video is still processing...')
    }
  }

  const createAnother = () => {
    navigate('/script')
  }

  if (!videoId) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography variant="h5" align="center">
          No video found. Please start from the beginning.
        </Typography>
        <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Button variant="contained" onClick={() => navigate('/script')}>
            Create New Video
          </Button>
        </Box>
      </Container>
    )
  }

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom sx={{ mt: 3 }}>
        Creating Your Video
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          {workflowStatus?.status === 'completed' ? (
            <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
          ) : (
            <CircularProgress size={80} sx={{ mb: 2 }} />
          )}
          
          <Typography variant="h5" gutterBottom>
            {workflowStatus?.status === 'completed' 
              ? 'Video Ready!' 
              : 'Processing your video...'}
          </Typography>
          
          <Typography variant="body1" color="textSecondary" gutterBottom>
            {workflowStatus?.status === 'completed'
              ? 'Your video has been successfully created'
              : 'This may take a few minutes'}
          </Typography>
        </Box>

        {/* Progress Bar */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">Progress</Typography>
            <Typography variant="body2">{progress}%</Typography>
          </Box>
          <LinearProgress 
            variant="determinate" 
            value={progress} 
            sx={{ height: 10, borderRadius: 5 }}
          />
        </Box>

        {/* Steps */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {workflowStatus?.steps?.map((step, index) => (
            <Grid item xs={6} sm={3} key={index}>
              <Card variant="outlined">
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="caption" color="textSecondary" gutterBottom>
                    {step.step.replace('_', ' ')}
                  </Typography>
                  <Chip
                    label={step.status}
                    color={step.status === 'completed' ? 'success' : 'default'}
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Video Preview */}
        {videoUrl && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Your Video
            </Typography>
            <Box
              component="video"
              src={videoUrl}
              controls
              sx={{
                width: '100%',
                borderRadius: 2,
                boxShadow: 3
              }}
            />
          </Box>
        )}

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button
            variant="contained"
            startIcon={<PlayArrowIcon />}
            onClick={playVideo}
            disabled={!videoUrl}
            size="large"
          >
            Play Video
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={downloadVideo}
            disabled={!videoUrl}
            size="large"
          >
            Download
          </Button>
          
          <Button
            variant="text"
            onClick={createAnother}
            size="large"
          >
            Create Another
          </Button>
        </Box>

        {/* Details */}
        <Box sx={{ mt: 4, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
          <Typography variant="subtitle2" gutterBottom>
            Video Details
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="body2">
                <strong>Style:</strong> {style || 'Default'}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2">
                <strong>Aspect Ratio:</strong> {aspectRatio || '9:16'}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2">
                <strong>Status:</strong> {workflowStatus?.status || 'processing'}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2">
                <strong>Video ID:</strong> {videoId}
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  )
}

export default VideoStatus