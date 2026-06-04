import uvicorn
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="ZTNA Trust Broker Engine")

# CORS Middleware configurations - allows frontend and backend to talk securely
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Data Structures
class LoginRequest(BaseModel):
    username: str
    password: str

class DevicePostureRequest(BaseModel):
    user: str
    disk_encrypted: bool
    os_version: str
    mfa_verified: bool

# 1. AUTHENTICATION ROUTE
@app.post("/api/login")
def login(credentials: LoginRequest):
    """Verifies user credentials and returns a mock access token."""
    if credentials.username == "admin_user" and credentials.password == "password123":
        return {
            "status": "success",
            "token": "mock-ztna-session-token-xyz123",
            "user": credentials.username
        }
    
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid security credentials. Access denied."
    )

# 2. ZERO TRUST POSTURE EVALUATION ROUTE
@app.post("/api/evaluate")
def evaluate_trust(posture: DevicePostureRequest):
    """Dynamically calculates device trust score and enforces mitigation rules."""
    base_score = 0.0

    if posture.mfa_verified:
        base_score += 0.45
    if posture.disk_encrypted:
        base_score += 0.35
    if posture.os_version == "2.0.0":
        base_score += 0.20  

    final_score = round(base_score, 2)

    if final_score >= 0.80:
        status_decision = "GRANTED"
        recommendation = "None. Device posture is completely compliant."
    elif final_score >= 0.40:
        status_decision = "LIMITED"
        if posture.os_version != "2.0.0":
            recommendation = "Upgrade OS to v2.0.0 (Latest) to achieve full access."
        elif not posture.mfa_verified:
            recommendation = "Multi-Factor Authentication required for elevated privileges."
        else:
            recommendation = "Enable Disk Encryption to satisfy data-at-rest policies."
    else:
        status_decision = "DENIED"
        recommendation = "Access revoked. Critical compliance violations. Remediate immediately."

    return {
        "score": final_score,
        "status": status_decision,
        "recommendation": recommendation
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
