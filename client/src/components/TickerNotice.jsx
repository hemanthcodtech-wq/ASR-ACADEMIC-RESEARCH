import React from 'react';
import { AlertTriangle, Mail } from 'lucide-react';
import './TickerNotice.css';

const TickerNotice = () => {
  return (
    <div className="asr-ticker-container" role="region" aria-label="Important Announcement Notice">
      <div className="asr-ticker-badge">
        <span className="asr-ticker-pulse"></span>
        <AlertTriangle size={14} className="asr-ticker-badge-icon" />
        <span className="asr-ticker-badge-text">IMPORTANT NOTICE</span>
      </div>

      <div className="asr-ticker-track-wrapper">
        <div className="asr-ticker-track">
          <div className="asr-ticker-content">
            <span className="asr-ticker-headline">DEAR AUTHORS:</span>
            <span className="asr-ticker-body">
              At ASR Academic Research Solutions, we continuously strive to provide a transparent, systematic, and efficient publication-support experience for all our authors. To make manuscript tracking easier and ensure that every author has access to the latest updates, we kindly request you to check your manuscript publication status directly through <strong>ASR ManuTrack</strong>.
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-body">
              All updates and communications received from the respective journals will be regularly updated on the portal, enabling authors to conveniently monitor the progress of their manuscripts in one place.
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-emphasis">
              To ensure a smooth and streamlined communication process, we sincerely request authors to avoid making individual phone calls or sending WhatsApp messages solely to enquire about manuscript status. Since the tracking process is being managed through ASR ManuTrack, repeated individual enquiries may lead to unnecessary communication delays and divert the team's attention from essential publication-related activities.
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-body">
              Please be assured that our team remains committed to monitoring manuscript progress and updating the portal as soon as relevant information is received from the respective journals.
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-contacts">
              <span className="contact-chunk"><strong>Paper &amp; Publication Queries:</strong> Publications Department – <a href="mailto:asrpublicationteam@gmail.com">asrpublicationteam@gmail.com</a></span>
              <span className="chunk-sep">|</span>
              <span className="contact-chunk"><strong>Accounts &amp; Finance Queries:</strong> Accounts Department – <a href="mailto:asracctsdepartment@gmail.com">asracctsdepartment@gmail.com</a></span>
              <span className="chunk-sep">|</span>
              <span className="contact-chunk"><strong>Research &amp; Innovation Queries:</strong> Research &amp; Innovation Department – <a href="mailto:asracademicresearch@gmail.com">asracademicresearch@gmail.com</a></span>
              <span className="chunk-sep">|</span>
              <span className="contact-chunk"><strong>General &amp; Other Assistance:</strong> Central Support &amp; Services Department – <a href="mailto:support@asracademicresearch.com">support@asracademicresearch.com</a></span>
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-thank">
              We genuinely appreciate your understanding and cooperation in adopting this systematic approach. Thank you for being a valued member of the ASR Academic Research Solutions family.
            </span>
          </div>

          {/* Duplicate track content for seamless, infinite rolling loop */}
          <div className="asr-ticker-content" aria-hidden="true">
            <span className="asr-ticker-headline">DEAR AUTHORS:</span>
            <span className="asr-ticker-body">
              At ASR Academic Research Solutions, we continuously strive to provide a transparent, systematic, and efficient publication-support experience for all our authors. To make manuscript tracking easier and ensure that every author has access to the latest updates, we kindly request you to check your manuscript publication status directly through <strong>ASR ManuTrack</strong>.
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-body">
              All updates and communications received from the respective journals will be regularly updated on the portal, enabling authors to conveniently monitor the progress of their manuscripts in one place.
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-emphasis">
              To ensure a smooth and streamlined communication process, we sincerely request authors to avoid making individual phone calls or sending WhatsApp messages solely to enquire about manuscript status. Since the tracking process is being managed through ASR ManuTrack, repeated individual enquiries may lead to unnecessary communication delays and divert the team's attention from essential publication-related activities.
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-body">
              Please be assured that our team remains committed to monitoring manuscript progress and updating the portal as soon as relevant information is received from the respective journals.
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-contacts">
              <span className="contact-chunk"><strong>Paper &amp; Publication Queries:</strong> Publications Department – <a href="mailto:asrpublicationteam@gmail.com">asrpublicationteam@gmail.com</a></span>
              <span className="chunk-sep">|</span>
              <span className="contact-chunk"><strong>Accounts &amp; Finance Queries:</strong> Accounts Department – <a href="mailto:asracctsdepartment@gmail.com">asracctsdepartment@gmail.com</a></span>
              <span className="chunk-sep">|</span>
              <span className="contact-chunk"><strong>Research &amp; Innovation Queries:</strong> Research &amp; Innovation Department – <a href="mailto:asracademicresearch@gmail.com">asracademicresearch@gmail.com</a></span>
              <span className="chunk-sep">|</span>
              <span className="contact-chunk"><strong>General &amp; Other Assistance:</strong> Central Support &amp; Services Department – <a href="mailto:support@asracademicresearch.com">support@asracademicresearch.com</a></span>
            </span>
            <span className="asr-ticker-divider">•</span>
            <span className="asr-ticker-thank">
              We genuinely appreciate your understanding and cooperation in adopting this systematic approach. Thank you for being a valued member of the ASR Academic Research Solutions family.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TickerNotice;
