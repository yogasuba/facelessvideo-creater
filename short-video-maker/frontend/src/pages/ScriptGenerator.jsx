import React, { useState, useEffect } from 'react'
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Chip,
  IconButton
} from '@mui/material'
import { 
  PlayArrow as PlayArrowIcon,
  ContentCopy as ContentCopyIcon,
  AutoAwesome as AutoAwesomeIcon
} from '@mui/icons-material'
import { toast } from 'react-toastify'
import apiService from '../api'

function ScriptGenerator() {
  const [prompt, setPrompt] = useState('')
  const [charCount, setCharCount] = useState(0)
  const [outputLanguage, setOutputLanguage] = useState('English')
  const [tone, setTone] = useState('neutral')
  const [videoScenes, setVideoScenes] = useState(10)
  const [pace, setPace] = useState('quick')
  const [loading, setLoading] = useState(false)
  const [languages, setLanguages] = useState([])
  const [tones, setTones] = useState([])
  const [examplePrompts, setExamplePrompts] = useState([])
  const [scriptResult, setScriptResult] = useState(null)

  useEffect(() => {
    loadConfig()
    loadExamplePrompts()
  }, [])

  const loadConfig = async () => {
    try {
      const [langRes, tonesRes] = await Promise.all([
        apiService.getLanguages(),
        apiService.getTones()
      ])
      setLanguages(langRes.data.data.languages)
      setTones(tonesRes.data.data.tones)
    } catch (error) {
      toast.error('Failed to load configuration')
    }
  }

  const loadExamplePrompts = async () => {
    try {
      const response = await apiService.getExamplePrompts()
      setExamplePrompts(response.data.data.prompts)
    } catch (error) {
      // Fallback prompts
      setExamplePrompts([
        "How AI will change our daily lives in the next 10 years",
        "Exploring the mysterious depths of the ocean and its creatures"
      ])
    }
  }

  const handlePromptChange = (e) => {
    const value = e.target.value
    setPrompt(value)
    setCharCount(value.length)
  }

  const useExamplePrompt = (example) => {
    setPrompt(example)
    setCharCount(example.length)
  }

  const generateScript = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter your video idea')
      return
    }

    if (charCount > 20000) {
      toast.error('Prompt exceeds 20000 characters limit')
      return
    }

    setLoading(true)
    try {
      const response = await apiService.generateScript({
        prompt,
        output_language: outputLanguage,
        tone,
        num_scenes: videoScenes,
        pace
      })
      setScriptResult(response.data.data)
      toast.success('Script generated successfully!')
    } catch (error) {
      toast.error('Failed to generate script')
    } finally {
      setLoading(false)
    }
  }

  const quickGenerate = async () => {
    if (!prompt.trim()) {
      // Use first example if no prompt
      useExamplePrompt(examplePrompts[0])
    }
    await generateScript()
  }

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom sx={{ mt: 3 }}>
        What is your video about?
      </Typography>
      <Typography variant="body1" color="textSecondary" gutterBottom>
        Write your idea or reference content
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>
          Type in your ideas or paste reference content.
        </Typography>

        <TextField
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          placeholder="Describe what your video should be about..."
          value={prompt}
          onChange={handlePromptChange}
          sx={{ mb: 2 }}
        />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="caption" color="textSecondary">
            {charCount}/20000
          </Typography>
          <Box>
            <Button
              variant="contained"
              onClick={generateScript}
              disabled={loading}
              startIcon={<AutoAwesomeIcon />}
              sx={{ mr: 1 }}
            >
              Generate
            </Button>
            <Button
              variant="outlined"
              onClick={quickGenerate}
              disabled={loading}
              startIcon={<PlayArrowIcon />}
            >
              Quick pace
            </Button>
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            Try these examples:
          </Typography>
          <Grid container spacing={1}>
            {examplePrompts.slice(0, 2).map((example, index) => (
              <Grid item xs={12} key={index}>
                <Card 
                  variant="outlined" 
                  sx={{ 
                    cursor: 'pointer',
                    '&:hover': { bgcolor: 'action.hover' }
                  }}
                  onClick={() => useExamplePrompt(example)}
                >
                  <CardContent sx={{ py: 1, '&:last-child': { pb: 1 } }}>
                    <Typography variant="body2">
                      {example}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Output language</InputLabel>
              <Select
                value={outputLanguage}
                onChange={(e) => setOutputLanguage(e.target.value)}
                label="Output language"
              >
                {languages.map((lang) => (
                  <MenuItem key={lang} value={lang}>{lang}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Tone</InputLabel>
              <Select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                label="Tone"
              >
                {tones.map((toneItem) => (
                  <MenuItem key={toneItem.id} value={toneItem.id}>
                    {toneItem.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Typography gutterBottom>
              Video Scenes ({videoScenes})
            </Typography>
            <Box sx={{ px: 2 }}>
              <Slider
                value={videoScenes}
                onChange={(e, value) => setVideoScenes(value)}
                min={4}
                max={16}
                marks={[
                  { value: 4, label: '4' },
                  { value: 16, label: '16' }
                ]}
                valueLabelDisplay="auto"
              />
            </Box>
          </Grid>
        </Grid>

        {loading && <LinearProgress sx={{ mt: 3 }} />}
      </Paper>

      {scriptResult && (
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Generated Script
          </Typography>
          <Box sx={{ mb: 2 }}>
            <Chip label={`${scriptResult.metadata.num_scenes} scenes`} size="small" sx={{ mr: 1 }} />
            <Chip label={scriptResult.metadata.tone} size="small" sx={{ mr: 1 }} />
            <Chip label={`${scriptResult.total_duration.toFixed(1)}s total`} size="small" />
          </Box>
          
          {scriptResult.scenes.map((scene) => (
            <Card key={scene.scene_number} sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="subtitle2" color="primary">
                  Scene {scene.scene_number} ({scene.duration_seconds}s)
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  {scene.narration}
                </Typography>
              </CardContent>
            </Card>
          ))}
          
          <Button
            variant="outlined"
            startIcon={<ContentCopyIcon />}
            onClick={() => {
              navigator.clipboard.writeText(
                scriptResult.scenes.map(s => s.narration).join('\n\n')
              )
              toast.success('Script copied to clipboard')
            }}
          >
            Copy Script
          </Button>
        </Paper>
      )}
    </Container>
  )
}

export default ScriptGenerator