import json
import urllib.request

url = 'http://127.0.0.1:5000/scan-voice'
payload = {'text': 'Caller said press 1 to confirm OTP and provide card details'}
req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
try:
    resp = urllib.request.urlopen(req, timeout=5)
    print(json.dumps(json.load(resp), indent=2))
except Exception as e:
    print('ERROR:', repr(e))
