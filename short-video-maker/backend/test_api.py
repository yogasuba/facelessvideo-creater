import requests
import json

BASE_URL = "http://localhost:8000/v1"
API_KEY = "test-key-123"

def test_all_endpoints():
    print("🧪 Testing Faceless Video Maker API")
    print("=" * 50)
    
    headers = {"X-API-Key": API_KEY, "Content-Type": "application/json"}
    
    # 1. Test Script Generation
    print("\n1. Testing Script Generation...")
    script_data = {
        "prompt": "Motivational story about failure",
        "duration_seconds": 60,
        "style": "professional",
        "target_platform": "youtube_shorts",
        "language": "en",
        "include_hashtags": True
    }
    response = requests.post(f"{BASE_URL}/scripts/generate", json=script_data, headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        script_result = response.json()
        script_id = script_result["data"]["script_id"]
        print(f"   ✓ Script ID: {script_id}")
    
    # 2. Test List Voices
    print("\n2. Testing Voice List...")
    response = requests.get(f"{BASE_URL}/audio/voices", headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        voices = response.json()["data"]["voices"]
        print(f"   ✓ Found {len(voices)} voices")
        voice_id = voices[0]["voice_id"]
    
    # 3. Test Audio Generation
    print("\n3. Testing Audio Generation...")
    audio_data = {
        "text": "The secret to productivity isn't working harder, it's sleeping better.",
        "voice_id": voice_id,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75
        }
    }
    response = requests.post(f"{BASE_URL}/audio/generate", json=audio_data, headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        audio_result = response.json()
        print(f"   ✓ Audio ID: {audio_result['data']['audio_id']}")
    
    # 4. Test List Styles
    print("\n4. Testing Visual Styles...")
    response = requests.get(f"{BASE_URL}/visuals/styles", headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        styles = response.json()["data"]["styles"]
        print(f"   ✓ Found {len(styles)} styles")
        style = styles[0]["id"]
    
    # 5. Test Visual Generation
    print("\n5. Testing Visual Generation...")
    visual_data = {
        "prompt": "Cinematic 3D Animation: A futuristic city at sunset",
        "style": style,
        "output_format": "video",
        "duration_seconds": 5,
        "aspect_ratio": "9:16",
        "resolution": "1080x1920",
        "parameters": {
            "num_inference_steps": 4,
            "guidance_scale": 7.5
        }
    }
    response = requests.post(f"{BASE_URL}/visuals/generate", json=visual_data, headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        visual_result = response.json()
        visual_id = visual_result["data"]["visual_id"]
        print(f"   ✓ Visual ID: {visual_id}")
    
    # 6. Test Video Creation
    print("\n6. Testing Video Creation...")
    video_data = {
        "project_name": "Motivational Sleep Video",
        "scenes": [
            {
                "scene_number": 1,
                "audio_file_url": "https://cdn.shortvideomaker.com/audio/scene1.mp3",
                "visual_url": "https://cdn.shortvideomaker.com/visuals/scene1.mp4",
                "duration": 5.2,
                "transition": "fade",
                "subtitles": {
                    "text": "Failure is not the opposite of success",
                    "font": "Arial",
                    "color": "#FFFFFF",
                    "background": "#00000080"
                }
            }
        ],
        "background_music": {
            "url": "https://cdn.shortvideomaker.com/music/inspirational.mp3",
            "volume": 0.3
        },
        "output_format": "mp4",
        "resolution": "1080x1920"
    }
    response = requests.post(f"{BASE_URL}/videos/create", json=video_data, headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        video_result = response.json()
        video_id = video_result["data"]["video_id"]
        print(f"   ✓ Video ID: {video_id}")
    
    # 7. Test Social Media Post
    print("\n7. Testing Social Media Post...")
    social_data = {
        "video_url": "https://cdn.shortvideomaker.com/videos/vid_12345.mp4",
        "platforms": ["youtube", "tiktok"],
        "platform_configs": {
            "youtube": {
                "title": "Why Sleep is Your Superpower",
                "description": "The science behind sleep and productivity",
                "tags": ["sleep", "productivity", "health"],
                "category": "Education",
                "privacy": "public"
            }
        },
        "publish_strategy": "simultaneous"
    }
    response = requests.post(f"{BASE_URL}/social/post", json=social_data, headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        social_result = response.json()
        print(f"   ✓ Post ID: {social_result['data']['post_id']}")
    
    # 8. Test Batch Project
    print("\n8. Testing Batch Project...")
    project_data = {
        "series_name": "Sleep Science Series",
        "theme": "sleep_health",
        "episode_count": 3,
        "episode_topics": [
            "Sleep cycles explained",
            "Best sleep positions",
            "Blue light effects"
        ],
        "style": "cinematic_3d",
        "voice_id": voice_id,
        "publish_schedule": "daily"
    }
    response = requests.post(f"{BASE_URL}/projects/batch", json=project_data, headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        project_result = response.json()
        project_id = project_result["data"]["project_id"]
        print(f"   ✓ Project ID: {project_id}")
    
    print("\n" + "=" * 50)
    print("✅ All API tests completed!")
    print("\n📊 Summary of generated IDs:")
    print(f"   Script ID: {script_id}")
    print(f"   Voice ID:  {voice_id}")
    print(f"   Visual ID: {visual_id}")
    print(f"   Video ID:  {video_id}")
    print(f"   Project ID:{project_id}")

if __name__ == "__main__":
    test_all_endpoints()