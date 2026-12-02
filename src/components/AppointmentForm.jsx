import React, { useState, useEffect } from 'react';
import { Phone, CheckCircle2, AlertCircle, Send, MessageCircle, ExternalLink } from 'lucide-react';
import { doctorsData, hospitalInfo } from '../data/hospitalData';
import { trackAppointmentSubmit, trackWhatsAppClick, trackCallClick } from '../utils/analytics';

/**
 * Returns today's calendar date in local YYYY-MM-DD format so date comparisons
 * remain accurate regardless of UTC offset.
 */
function getTodayLocalISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Normalizes and validates a 10-digit Indian mobile number (starting with 6-9).
 * Accepts optional +91 / 91 country prefix or leading 0.
 */
function parseValidIndianMobile(raw) {
  const digits = raw.replace(/\D/g, '');
  let normalized = digits;
  if (digits.length === 12 && digits.startsWith('91')) {
    normalized = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    normalized = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(normalized) ? normalized : null;
}

/**
 * Builds standard HTTPS click-to-chat WhatsApp URLs:
 * - WhatsApp Web on desktop browsers (no forced whatsapp:// desktop app protocol)
 * - Universal wa.me link on mobile browsers so Android/iOS open WhatsApp when installed
 */
function buildWhatsAppClickToChatUrl(phoneWithCountryCode, encodedText) {
  const isMobile =
    typeof navigator !== 'undefined' &&
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  if (isMobile) {
    return `https://wa.me/${phoneWithCountryCode}?text=${encodedText}`;
  }
  return `https://web.whatsapp.com/send?phone=${phoneWithCountryCode}&text=${encodedText}`;
}

export default function AppointmentForm({ defaultDoctor = "" }) {
  const [formData, setFormData] = useState({
    patientName: "",
    contactNumber: "",
    preferredDoctor: defaultDoctor,
    preferredDate: "",
    preferredSession: "Morning (9:00 AM – 1:00 PM)",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setFormData(prev => ({ ...prev, preferredDoctor: defaultDoctor }));
  }, [defaultDoctor]);

  const activeDoctors = doctorsData.filter(d => d.rosterApproved);
  const todayISO = getTodayLocalISO();
  const enquiryDigits = hospitalInfo.contact.enquiryMobileRaw || "6381907621";
  const enquiryDisplay = hospitalInfo.contact.enquiryMobile || "+91 63819 07621";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.patientName.trim()) {
      setError("Please enter the patient's full name.");
      return;
    }

    const validMobile = parseValidIndianMobile(formData.contactNumber);
    if (!validMobile) {
      setError("Please enter a valid 10-digit Indian mobile number (starting with 6–9).");
      return;
    }

    if (!formData.preferredDate) {
      setError("Please select a preferred date for the appointment enquiry.");
      return;
    }

    if (formData.preferredDate < getTodayLocalISO()) {
      setError("Please select today's date or a future date.");
      return;
    }

    const selectedDoc = formData.preferredDoctor || "Any Available Specialist";
    const patientNote = formData.message.trim() ? `\n*Note:* ${formData.message.trim()}` : '';

    const waText = encodeURIComponent(
      `*New Appointment Enquiry - Sri Padmapriya Hospital*\n\n` +
      `*Patient Name:* ${formData.patientName.trim()}\n` +
      `*Contact Number:* +91 ${validMobile}\n` +
      `*Preferred Doctor:* ${selectedDoc}\n` +
      `*Preferred Date:* ${formData.preferredDate}\n` +
      `*Preferred Session:* ${formData.preferredSession}` +
      patientNote + `\n\n` +
      `Please confirm specialist availability.`
    );

    const targetUrl = buildWhatsAppClickToChatUrl(`91${enquiryDigits}`, waText);
    setWhatsappUrl(targetUrl);

    // Privacy-safe generic conversion event (contains zero patient, doctor, or appointment details)
    trackAppointmentSubmit();

    // Open synchronously inside the click/submit event handler to avoid async popup blockers
    let blocked = false;
    try {
      const popup = window.open(targetUrl, '_blank');
      if (popup && !popup.closed) {
        try {
          popup.opener = null;
        } catch {
          // Cross-origin restriction ignored safely
        }
      } else {
        blocked = true;
      }
    } catch {
      blocked = true;
    }

    setPopupBlocked(blocked);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#155943] rounded-md p-6 sm:p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#E8F3EE] text-[#155943] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold text-[#24212A]">
          Appointment Enquiry Ready
        </h3>

        <p className="text-xs sm:text-sm text-[#24212A] font-medium max-w-md mx-auto leading-relaxed">
          Your appointment enquiry is ready. Please press Send in WhatsApp to submit it to the hospital.
        </p>

        {popupBlocked && (
          <div className="p-3 rounded-md bg-amber-50 border border-amber-200 max-w-md mx-auto text-left text-xs text-amber-900">
            <strong>Action Required:</strong> Your browser prevented automatic opening of WhatsApp. Click <strong>Continue to WhatsApp</strong> below to open WhatsApp with your details pre-filled.
          </div>
        )}

        <div className="p-4 rounded-md bg-[#FAF9FB] border border-[#E5E1E7] max-w-md mx-auto text-left text-xs text-[#69636E] space-y-1.5">
          <div className="font-bold text-[#24212A]">
            Hospital WhatsApp Desk: {enquiryDisplay}
          </div>
          <p>
            Summary for <strong className="text-[#24212A]">{formData.patientName.trim()}</strong> —{' '}
            <strong className="text-[#24212A]">{formData.preferredDoctor || "Any Available Specialist"}</strong> on{' '}
            <strong className="text-[#24212A]">{formData.preferredDate}</strong> ({formData.preferredSession}).
          </p>
          <p>
            The hospital receives your request only after you press <strong>Send</strong> in WhatsApp. Once sent, our reception team will confirm specialist availability by phone.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('appointment_form_continue')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#155943] hover:bg-[#0e4030] text-white font-semibold text-xs transition-colors shadow-xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Continue to WhatsApp</span>
            <ExternalLink className="w-3 h-3 opacity-80" />
          </a>
          <a
            href={`tel:${hospitalInfo.contact.receptionLandline}`}
            onClick={() => trackCallClick('appointment_form_call')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-white border border-[#E5E1E7] text-[#24212A] hover:bg-[#FAF9FB] font-semibold text-xs transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Reception ({hospitalInfo.contact.receptionLandline})</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setPopupBlocked(false);
              setWhatsappUrl("");
              setError("");
              setFormData({
                patientName: "",
                contactNumber: "",
                preferredDoctor: defaultDoctor,
                preferredDate: "",
                preferredSession: "Morning (9:00 AM – 1:00 PM)",
                message: ""
              });
            }}
            className="w-full sm:w-auto px-4 py-2.5 rounded-md bg-white border border-[#E5E1E7] text-[#69636E] hover:text-[#24212A] hover:bg-[#FAF9FB] font-semibold text-xs transition-colors cursor-pointer"
          >
            New Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-md border border-[#E5E1E7] p-6 sm:p-8">

      <div className="mb-5">
        <h3 className="text-xl font-bold text-[#24212A]">
          Request an Appointment Enquiry
        </h3>
        <p className="text-xs text-[#69636E] mt-1">
          Provide your details below to open WhatsApp with your enquiry pre-filled for our hospital front desk ({enquiryDisplay}).
        </p>
      </div>

      {error && (
        <div role="alert" className="mb-4 p-3 rounded-md bg-[#FFF5F5] border border-[#FED7D7] text-[#C53030] text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>

        {/* Patient Name & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="patientName" className="block text-xs font-semibold text-[#24212A] mb-1">
              Patient Full Name *
            </label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              placeholder="e.g. Ramesh Kumar"
              required
              className="w-full px-3 py-2 rounded-md border border-[#E5E1E7] focus:border-[#78266F] text-xs outline-none bg-white"
            />
          </div>

          <div>
            <label htmlFor="contactNumber" className="block text-xs font-semibold text-[#24212A] mb-1">
              10-Digit Mobile Number *
            </label>
            <input
              type="tel"
              id="contactNumber"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="e.g. 98400 12345"
              inputMode="numeric"
              required
              className="w-full px-3 py-2 rounded-md border border-[#E5E1E7] focus:border-[#78266F] text-xs outline-none bg-white font-mono"
            />
          </div>
        </div>

        {/* Doctor & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="preferredDoctor" className="block text-xs font-semibold text-[#24212A] mb-1">
              Preferred Doctor or Specialty
            </label>
            <select
              id="preferredDoctor"
              name="preferredDoctor"
              value={formData.preferredDoctor}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-[#E5E1E7] focus:border-[#78266F] text-xs outline-none bg-white"
            >
              <option value="">-- Any Available Specialist --</option>
              {activeDoctors.map((doc) => (
                <option key={doc.id} value={doc.name}>
                  {doc.name} ({doc.speciality.split('|')[0].trim()})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="preferredDate" className="block text-xs font-semibold text-[#24212A] mb-1">
              Preferred Date *
            </label>
            <input
              type="date"
              id="preferredDate"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              min={todayISO}
              required
              className="w-full px-3 py-2 rounded-md border border-[#E5E1E7] focus:border-[#78266F] text-xs outline-none bg-white"
            />
          </div>
        </div>

        {/* Time Window */}
        <div>
          <label htmlFor="preferredSession" className="block text-xs font-semibold text-[#24212A] mb-1">
            Preferred Time Window
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            {["Morning (9:00 AM – 1:00 PM)", "Afternoon (1:00 PM – 4:00 PM)", "Evening (4:00 PM – 8:00 PM)"].map((slot) => (
              <label
                key={slot}
                className={`flex items-center gap-2 p-2 rounded-md border cursor-pointer ${
                  formData.preferredSession === slot
                    ? 'border-[#78266F] bg-[#FAF9FB] text-[#78266F] font-semibold'
                    : 'border-[#E5E1E7] text-[#69636E]'
                }`}
              >
                <input
                  type="radio"
                  name="preferredSession"
                  value={slot}
                  checked={formData.preferredSession === slot}
                  onChange={handleChange}
                  className="accent-[#78266F]"
                />
                <span>{slot.split('(')[0]}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Short Note */}
        <div>
          <label htmlFor="message" className="block text-xs font-semibold text-[#24212A] mb-1">
            Optional Short Message
          </label>
          <input
            type="text"
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="e.g. First time consultation / Follow-up"
            maxLength={180}
            className="w-full px-3 py-2 rounded-md border border-[#E5E1E7] focus:border-[#78266F] text-xs outline-none bg-white"
          />
        </div>

        <p className="text-[11px] text-[#69636E]">
          Note: Clicking Submit prepares your enquiry in WhatsApp ({enquiryDisplay}). Please press Send in WhatsApp so our reception team can confirm your appointment.
        </p>

        <button
          type="submit"
          className="w-full py-2.5 px-4 rounded-md bg-[#78266F] hover:bg-[#621d5a] text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Submit Appointment Enquiry</span>
        </button>

      </form>

    </div>
  );
}
