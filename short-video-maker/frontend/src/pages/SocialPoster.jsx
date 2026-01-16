import React, { useState } from 'react'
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
  FormControlLabel,
  Checkbox,
  Chip,
  Alert,
  AlertTitle,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material'
import { 
  YouTube as YouTubeIcon,
  TikTok as TikTokIcon,
  Instagram as InstagramIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon
} from '@mui/icons-material'
import { toast } from 'react-toastify'
import apiService from '../api'

function SocialPoster() {
  const [formData, setFormData] = useState({
    video_url: 'https://example.com/video.mp4',
    platforms: ['youtube', 'tiktok'],
    platform_configs: {
      youtube: {
        title: 'My Awesome Video',
        description: 'Check out this amazing video!',
        tags: ['video', 'awesome', 'content']
      },
      tiktok: {
        caption: 'This is so cool! #awesome #video'
      },
      instagram: {
        caption: 'Sharing something special! #instagram #video'
      }
    },
    publish_strategy: 'simultaneous'
  })
  const [loading, setLoading] = useState(false)
  const [postResult, setPostResult] = useState(null)

  const platforms = [
    { id: 'youtube', name: 'YouTube', icon: <YouTubeIcon />, color: '#FF0000' },
    { id: 'tiktok', name: 'TikTok', icon: <TikTokIcon />, color: '#000000' },
    { id: 'instagram', name: 'Instagram', icon: <InstagramIcon />, color: '#E4405F' }
  ]

  const handlePlatformToggle = (platformId) => {
    const currentPlatforms = [...formData.platforms]
    if (currentPlatforms.includes(platformId)) {
      setFormData({
        ...formData,
        platforms: currentPlatforms.filter(p => p !== platformId)
      })
    } else {
      setFormData({
        ...formData,
        platforms: [...currentPlatforms, platformId]
      })
    }
  }

  const postToSocial = async () => {
    if (formData.platforms.length === 0) {
      toast.error('Please select at least one platform')
      return
    }

    setLoading(true)
    try {
      const response = await apiService.postToSocial(formData)
      setPostResult(response.data.data)
      toast.success('Social media posts initiated!')
    } catch (error) {
      toast.error('Failed to post to social media')
    } finally {
      setLoading(false)
    }
  }

  const getPlatformIcon = (platformId) => {
    const platform = platforms.find(p => p.id === platformId)
    return platform ? platform.icon : null
  }

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Social Media Poster
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Post Video to Social Media
            </Typography>

            <TextField
              fullWidth
              label="Video URL"
              value={formData.video_url}
              onChange={(e) => setFormData({...formData, video_url: e.target.value})}
              sx={{ mb: 3 }}
            />

            <Typography variant="subtitle1" gutterBottom sx={{ mb: 2 }}>
              Select Platforms
            </Typography>
            
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {platforms.map((platform) => (
                <Grid item key={platform.id}>
                  <Chip
                    icon={platform.icon}
                    label={platform.name}
                    onClick={() => handlePlatformToggle(platform.id)}
                    color={formData.platforms.includes(platform.id) ? "primary" : "default"}
                    variant={formData.platforms.includes(platform.id) ? "filled" : "outlined"}
                    sx={{ 
                      '& .MuiChip-icon': { color: platform.color },
                      minWidth: 120
                    }}
                  />
                </Grid>
              ))}
            </Grid>

            <Typography variant="subtitle1" gutterBottom>
              Platform Settings
            </Typography>

            {formData.platforms.includes('youtube') && (
              <Card variant="outlined" sx={{ mb: 2 }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <YouTubeIcon sx={{ color: '#FF0000', mr: 1 }} />
                    <Typography variant="subtitle2">YouTube Settings</Typography>
                  </Box>
                  <TextField
                    fullWidth
                    label="Title"
                    size="small"
                    value={formData.platform_configs.youtube.title}
                    onChange={(e) => setFormData({
                      ...formData,
                      platform_configs: {
                        ...formData.platform_configs,
                        youtube: {
                          ...formData.platform_configs.youtube,
                          title: e.target.value
                        }
                      }
                    })}
                    sx={{ mb: 1 }}
                  />
                  <TextField
                    fullWidth
                    label="Description"
                    size="small"
                    multiline
                    rows={2}
                    value={formData.platform_configs.youtube.description}
                    onChange={(e) => setFormData({
                      ...formData,
                      platform_configs: {
                        ...formData.platform_configs,
                        youtube: {
                          ...formData.platform_configs.youtube,
                          description: e.target.value
                        }
                      }
                    })}
                  />
                </CardContent>
              </Card>
            )}

            {formData.platforms.includes('tiktok') && (
              <Card variant="outlined" sx={{ mb: 2 }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <TikTokIcon sx={{ mr: 1 }} />
                    <Typography variant="subtitle2">TikTok Settings</Typography>
                  </Box>
                  <TextField
                    fullWidth
                    label="Caption"
                    size="small"
                    multiline
                    rows={2}
                    value={formData.platform_configs.tiktok.caption}
                    onChange={(e) => setFormData({
                      ...formData,
                      platform_configs: {
                        ...formData.platform_configs,
                        tiktok: {
                          ...formData.platform_configs.tiktok,
                          caption: e.target.value
                        }
                      }
                    })}
                  />
                </CardContent>
              </Card>
            )}

            {loading && <LinearProgress sx={{ mb: 2 }} />}

            <Button
              variant="contained"
              onClick={postToSocial}
              disabled={loading}
              fullWidth
              size="large"
            >
              Post to Social Media
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Preview & Results
            </Typography>

            <Alert severity="info" sx={{ mb: 3 }}>
              <AlertTitle>Note</AlertTitle>
              This is a demo. In production, you would need to authenticate with each platform first.
            </Alert>

            {postResult ? (
              <Box>
                <Alert severity="success" sx={{ mb: 3 }}>
                  <AlertTitle>Posting Complete!</AlertTitle>
                  Post ID: {postResult.post_id}
                </Alert>

                <Typography variant="subtitle1" gutterBottom>
                  Platform Results
                </Typography>
                
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Platform</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>URL</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {Object.entries(postResult.platform_results).map(([platform, result]) => (
                        <TableRow key={platform}>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              {getPlatformIcon(platform)}
                              <Typography sx={{ ml: 1 }}>
                                {platform.charAt(0).toUpperCase() + platform.slice(1)}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            {result.success ? (
                              <Chip
                                icon={<CheckCircleIcon />}
                                label="Success"
                                color="success"
                                size="small"
                              />
                            ) : (
                              <Chip
                                icon={<ErrorIcon />}
                                label="Failed"
                                color="error"
                                size="small"
                              />
                            )}
                          </TableCell>
                          <TableCell>
                            {result.success ? (
                              <Button
                                size="small"
                                href={result.url}
                                target="_blank"
                              >
                                View Post
                              </Button>
                            ) : (
                              <Typography variant="body2" color="error">
                                {result.error}
                              </Typography>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
                  <Typography variant="body2">
                    <strong>Publish Strategy:</strong> {postResult.publish_strategy}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Posted At:</strong> {new Date(postResult.posted_at).toLocaleString()}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Video URL:</strong> {postResult.video_url}
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="body1" color="textSecondary">
                  Post to see results here
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                  Select platforms and click "Post to Social Media"
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}

export default SocialPoster