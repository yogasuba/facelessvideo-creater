import React, { useState, useEffect } from 'react'
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip
} from '@mui/material'
import { Add as AddIcon, Delete as DeleteIcon, PlayArrow as PlayIcon } from '@mui/icons-material'
import { toast } from 'react-toastify'
import apiService from '../api'

function VideoCreator() {
  const [scenes, setScenes] = useState([
    {
      scene_number: 1,
      audio_url: 'https://example.com/audio1.mp3',
      visual_url: 'https://picsum.photos/1080/1920?random=1',
      duration: 5.0,
      transition: 'fade'
    }
  ])
  const [projectName, setProjectName] = useState('My Video Project')
  const [loading, setLoading] = useState(false)
  const [videoResult, setVideoResult] = useState(null)
  const [polling, setPolling] = useState(false)
  const [openSceneDialog, setOpenSceneDialog] = useState(false)
  const [newScene, setNewScene] = useState({
    audio_url: '',
    visual_url: '',
    duration: 5.0,
    transition: 'fade'
  })

  const addScene = () => {
    const newSceneNumber = scenes.length + 1
    setScenes([
      ...scenes,
      {
        scene_number: newSceneNumber,
        audio_url: `https://example.com/audio${newSceneNumber}.mp3`,
        visual_url: `https://picsum.photos/1080/1920?random=${newSceneNumber}`,
        duration: 5.0,
        transition: 'fade'
      }
    ])
  }

  const removeScene = (index) => {
    const updatedScenes = scenes.filter((_, i) => i !== index)
    // Re-number scenes
    const renumberedScenes = updatedScenes.map((scene, i) => ({
      ...scene,
      scene_number: i + 1
    }))
    setScenes(renumberedScenes)
  }

  const createVideo = async () => {
    if (scenes.length === 0) {
      toast.error('Please add at least one scene')
      return
    }

    setLoading(true)
    try {
      const response = await apiService.createVideo({
        project_name: projectName,
        scenes: scenes,
        output_format: 'mp4',
        resolution: '1080x1920'
      })
      setVideoResult(response.data.data)
      startPolling(response.data.data.video_id)
      toast.success('Video creation started!')
    } catch (error) {
      toast.error('Failed to create video')
    } finally {
      setLoading(false)
    }
  }

  const startPolling = async (videoId) => {
    setPolling(true)
    
    const poll = async () => {
      try {
        const response = await apiService.checkVideoStatus(videoId)
        const data = response.data.data
        
        setVideoResult(data)
        
        if (data.status === 'completed') {
          setPolling(false)
          toast.success('Video creation completed!')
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
    }, 5000)
  }

  const playMockVideo = () => {
    window.open('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', '_blank')
  }

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Video Creator
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Create Video from Scenes
            </Typography>

            <TextField
              fullWidth
              label="Project Name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              sx={{ mb: 3 }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="subtitle1">
                Scenes ({scenes.length} total)
              </Typography>
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={addScene}
              >
                Add Scene
              </Button>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Scene #</TableCell>
                    <TableCell>Audio URL</TableCell>
                    <TableCell>Visual URL</TableCell>
                    <TableCell>Duration (s)</TableCell>
                    <TableCell>Transition</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {scenes.map((scene, index) => (
                    <TableRow key={index}>
                      <TableCell>{scene.scene_number}</TableCell>
                      <TableCell>
                        <Chip 
                          label="Audio" 
                          size="small" 
                          color="primary" 
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label="Image" 
                          size="small" 
                          color="secondary" 
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>{scene.duration}</TableCell>
                      <TableCell>{scene.transition}</TableCell>
                      <TableCell>
                        <IconButton 
                          size="small" 
                          onClick={() => removeScene(index)}
                          color="error"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                Total Duration: {scenes.reduce((sum, scene) => sum + scene.duration, 0).toFixed(1)} seconds
              </Typography>
              <Typography variant="body2">
                Output: MP4, 1080x1920 resolution
              </Typography>
            </Box>

            {(loading || polling) && (
              <Box sx={{ mt: 2, mb: 2 }}>
                <LinearProgress />
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {polling ? `Processing video... ${videoResult?.progress || 0}%` : 'Creating video...'}
                </Typography>
              </Box>
            )}

            <Button
              variant="contained"
              onClick={createVideo}
              disabled={loading || polling}
              fullWidth
              size="large"
              sx={{ mt: 3 }}
            >
              Create Video
            </Button>
          </Paper>
        </Grid>

        {videoResult && (
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Video Creation Status
              </Typography>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="subtitle1" gutterBottom>
                        Video Details
                      </Typography>
                      <Typography variant="body2">
                        <strong>Video ID:</strong> {videoResult.video_id}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Status:</strong> 
                        <Chip 
                          label={videoResult.status} 
                          size="small" 
                          color={videoResult.status === 'completed' ? 'success' : 'warning'}
                          sx={{ ml: 1 }}
                        />
                      </Typography>
                      <Typography variant="body2">
                        <strong>Progress:</strong> {videoResult.progress}%
                      </Typography>
                      <Typography variant="body2">
                        <strong>Scene Count:</strong> {videoResult.scene_count}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Total Duration:</strong> {videoResult.total_duration?.toFixed(1)}s
                      </Typography>
                      
                      {videoResult.status === 'completed' && (
                        <Box sx={{ mt: 2 }}>
                          <Button
                            variant="contained"
                            startIcon={<PlayIcon />}
                            onClick={playMockVideo}
                            sx={{ mr: 2 }}
                          >
                            Play Video
                          </Button>
                          <Button
                            variant="outlined"
                            href={videoResult.download_url || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'}
                            target="_blank"
                          >
                            Download
                          </Button>
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="subtitle1" gutterBottom>
                        Timeline
                      </Typography>
                      <Box sx={{ mt: 2 }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={videoResult.progress} 
                          sx={{ height: 10, borderRadius: 5 }}
                        />
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                          <Typography variant="caption">
                            Started
                          </Typography>
                          <Typography variant="caption">
                            {videoResult.progress}%
                          </Typography>
                          <Typography variant="caption">
                            Completed
                          </Typography>
                        </Box>
                      </Box>
                      
                      {videoResult.estimated_completion && (
                        <Box sx={{ mt: 3 }}>
                          <Typography variant="body2">
                            <strong>Estimated Completion:</strong>
                          </Typography>
                          <Typography variant="body2">
                            {new Date(videoResult.estimated_completion).toLocaleTimeString()}
                          </Typography>
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        )}
      </Grid>
    </Container>
  )
}

export default VideoCreator