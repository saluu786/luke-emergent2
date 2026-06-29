from fastapi import FastAPI, APIRouter, HTTPException, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import html as html_lib
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import resend


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend email config (optional — quotes still save even if email fails or is unconfigured)
RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "").strip()
SENDER_EMAIL = os.environ.get("SENDER_EMAIL", "onboarding@resend.dev").strip()
OWNER_EMAIL = os.environ.get("OWNER_EMAIL", "adammoffat1605@icloud.com").strip()
OWNER_NAME = os.environ.get("OWNER_NAME", "A.Moffat Flooring").strip()
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

app = FastAPI(title="Carpet & Lino Fitted by A.Moffat API")
api_router = APIRouter(prefix="/api")


# -------- Models --------
class QuoteRequestCreate(BaseModel):
    model_config = ConfigDict(extra="ignore")

    name: str = Field(min_length=1, max_length=120)
    phone: str = Field(min_length=5, max_length=40)
    email: Optional[EmailStr] = None
    postcode: Optional[str] = Field(default=None, max_length=20)
    property_type: Optional[str] = Field(default=None, max_length=60)
    service: Optional[str] = Field(default=None, max_length=120)
    message: Optional[str] = Field(default=None, max_length=2000)


class QuoteRequest(QuoteRequestCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"


# -------- Email helper --------
def _esc(v):
    return html_lib.escape(str(v)) if v else ""


def _build_quote_email_html(q: QuoteRequest) -> str:
    rows = [
        ("Name", q.name),
        ("Phone", q.phone),
        ("Email", q.email or "—"),
        ("Postcode", q.postcode or "—"),
        ("Property type", q.property_type or "—"),
        ("Service interested", q.service or "—"),
        ("Message", q.message or "—"),
        ("Submitted", q.created_at.strftime("%a %d %b %Y, %H:%M UTC")),
        ("Reference", q.id),
    ]
    row_html = "".join(
        f"""
        <tr>
          <td style="padding:10px 14px;border:1px solid #e6dfd0;background:#f5efe4;font-family:Arial,sans-serif;font-size:12px;font-weight:bold;color:#0d1f4e;text-transform:uppercase;letter-spacing:0.08em;width:40%;vertical-align:top;">{_esc(label)}</td>
          <td style="padding:10px 14px;border:1px solid #e6dfd0;background:#ffffff;font-family:Arial,sans-serif;font-size:14px;color:#1b1d24;line-height:1.5;vertical-align:top;white-space:pre-wrap;">{_esc(val)}</td>
        </tr>
        """
        for label, val in rows
    )

    call_link = "tel:" + _esc(q.phone)
    wa_phone = "".join(ch for ch in (q.phone or "") if ch.isdigit())
    if wa_phone.startswith("0"):
        wa_phone = "44" + wa_phone[1:]
    mailto = f"mailto:{_esc(q.email)}" if q.email else ""

    actions = ""
    if q.phone:
        actions += (
            f'<a href="{call_link}" '
            f'style="display:inline-block;background:#0d1f4e;color:#fff;padding:10px 18px;'
            f'border-radius:3px;text-decoration:none;font-family:Arial,sans-serif;'
            f'font-weight:bold;font-size:13px;margin-right:6px;">Call {_esc(q.phone)}</a>'
        )
        if wa_phone:
            actions += (
                f'<a href="https://wa.me/{wa_phone}" '
                f'style="display:inline-block;background:#25d366;color:#fff;padding:10px 18px;'
                f'border-radius:3px;text-decoration:none;font-family:Arial,sans-serif;'
                f'font-weight:bold;font-size:13px;margin-right:6px;">WhatsApp</a>'
            )
    if mailto:
        actions += (
            f'<a href="{mailto}" '
            f'style="display:inline-block;background:#e51c24;color:#fff;padding:10px 18px;'
            f'border-radius:3px;text-decoration:none;font-family:Arial,sans-serif;'
            f'font-weight:bold;font-size:13px;">Reply by email</a>'
        )

    return f"""<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#fbfaf7;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#fbfaf7;padding:24px 0;">
    <tr><td align="center">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width:600px;background:#ffffff;border:1px solid #e6dfd0;">
        <tr>
          <td style="background:#0d1f4e;color:#fff;padding:24px 28px;border-bottom:4px solid #e51c24;">
            <p style="margin:0;font-family:Arial,sans-serif;font-size:11px;font-weight:bold;letter-spacing:0.18em;text-transform:uppercase;color:#e51c24;">New website enquiry</p>
            <h1 style="margin:6px 0 0 0;font-family:Arial Black,Arial,sans-serif;font-size:24px;color:#ffffff;letter-spacing:-0.01em;">{_esc(q.name)} — Quote Request</h1>
            <p style="margin:6px 0 0 0;font-family:Arial,sans-serif;font-size:13px;color:rgba(255,255,255,0.8);">Sent via floorsbyamoffat.co.uk</p>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 28px 8px 28px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
              {row_html}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 28px 24px 28px;">
            {actions}
          </td>
        </tr>
        <tr>
          <td style="background:#0f1117;color:rgba(255,255,255,0.7);padding:14px 28px;font-family:Arial,sans-serif;font-size:11px;text-align:center;letter-spacing:0.04em;">
            CARPET &amp; LINO FITTED BY A.MOFFAT &nbsp;·&nbsp; QUALITY WORK · GREAT FINISH · BUILT TO LAST
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body></html>"""


async def _send_quote_email(q: QuoteRequest) -> None:
    """Fire-and-forget email send. Never raises into the request flow."""
    if not RESEND_API_KEY:
        logger.warning("RESEND_API_KEY not set — skipping email notification")
        return
    try:
        from_name = f"{q.name} via {OWNER_NAME}".replace('"', "'")
        params = {
            "from": f'"{from_name}" <{SENDER_EMAIL}>',
            "to": [OWNER_EMAIL],
            "subject": f"New quote request — {q.name}"
            + (f" ({q.service})" if q.service else ""),
            "html": _build_quote_email_html(q),
        }
        if q.email:
            params["reply_to"] = [q.email]
        result = await asyncio.to_thread(resend.Emails.send, params)
        logger.info("Quote email sent id=%s for ref=%s", result.get("id"), q.id)
    except Exception:
        logger.exception("Failed to send quote notification email (ref=%s)", q.id)


# -------- Routes --------
@api_router.get("/")
async def root():
    return {"message": "Carpet & Lino Fitted by A.Moffat API"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "time": datetime.now(timezone.utc).isoformat()}


@api_router.post("/quote", response_model=QuoteRequest)
async def submit_quote(payload: QuoteRequestCreate, background: BackgroundTasks):
    try:
        obj = QuoteRequest(**payload.model_dump())
        doc = obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        await db.quote_requests.insert_one(doc)
        # Notify owner — runs after the response is sent so the form never blocks
        background.add_task(_send_quote_email, obj)
        return obj
    except Exception as e:
        logger.exception("Failed to save quote request")
        raise HTTPException(status_code=500, detail="Could not save quote request") from e


@api_router.get("/quotes", response_model=List[QuoteRequest])
async def list_quotes():
    docs = await db.quote_requests.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            try:
                d['created_at'] = datetime.fromisoformat(d['created_at'])
            except Exception:
                pass
    return docs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
