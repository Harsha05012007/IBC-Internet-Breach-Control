import sys, os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from app import detect_voice_fraud

sample = "Caller asked me to verify OTP and provide card number to prevent account suspension"
print(detect_voice_fraud(sample))
