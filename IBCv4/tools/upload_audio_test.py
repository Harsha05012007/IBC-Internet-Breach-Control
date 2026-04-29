import requests
file_path = r'C:\Users\pkira\OneDrive\Desktop\WhatsApp Audio 2026-01-29 at 11.01.46.mp4'
url = 'http://127.0.0.1:5000/transcribe-audio'
with open(file_path, 'rb') as f:
    files = {'file': (file_path.split('\\')[-1], f, 'video/mp4')}
    r = requests.post(url, files=files, timeout=120)
    print('Status:', r.status_code)
    try:
        print(r.json())
    except Exception:
        print('Response text:', r.text)
