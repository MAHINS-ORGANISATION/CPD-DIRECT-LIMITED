import { Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import type { UserProfile } from '@/context/app-context';

type OrderPayload = {
  company: string;
  services: string[];
  notes: string;
  contactMethod?: string;
  deliveryTimeline?: string;
};

export type OrderPdfResult = {
  uri: string;
  /** True when the OS share/save sheet was shown; false when only written to local cache. */
  sharedViaSheet: boolean;
};

const escapeHtml = (text: string): string => {
  if (!text) return '';
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
};

const generateReference = () => {
  const now = new Date();
  return `CPD-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(
    now.getTime()
  ).slice(-4)}`;
};

export async function generateOrderPdf(order: OrderPayload, profile: UserProfile): Promise<OrderPdfResult> {
  const generatedAt = new Date();
  const formattedDate = escapeHtml(
    generatedAt.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  );

  const reference = escapeHtml(generateReference());
  const servicesList = order.services.map((service) => `<li>${escapeHtml(service)}</li>`).join('');
  const avatarDisplay = escapeHtml(profile.avatar?.trim() || '🧑');

  const html = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>CPD Direct — Order confirmation</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          @page { margin: 15mm; size: A4; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
            color: #17212f;
            font-size: 11px;
            line-height: 1.55;
          }
          .header { border-bottom: 2px solid #2b6ef2; padding-bottom: 12px; margin-bottom: 18px; }
          .brand { font-size: 24px; color: #2b6ef2; font-weight: 800; }
          .tag { color: #526073; font-size: 10px; margin-top: 4px; letter-spacing: 0.04em; }
          .meta { margin-top: 10px; background: #f4f8ff; border: 1px solid #d5e4ff; border-radius: 8px; padding: 8px 10px; }
          .meta-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
          .meta-row:last-child { margin-bottom: 0; }
          .section {
            background: #fbfdff; border: 1px solid #e5ecf8; border-radius: 10px; padding: 14px; margin-bottom: 14px;
            page-break-inside: avoid;
          }
          .section h2 { font-size: 14px; color: #12306f; margin-bottom: 8px; font-weight: 700; }
          .services li { margin-left: 18px; margin-bottom: 4px; }
          .muted { color: #5f6f85; }
          .footer { margin-top: 16px; border-top: 1px solid #e2e8f0; padding-top: 12px; text-align: center; color: #4b5563; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="brand">CPD Direct</div>
          <div class="tag">CPD DIRECT LIMITED</div>
          <div class="meta">
            <div class="meta-row"><strong>Reference</strong><span>${reference}</span></div>
            <div class="meta-row"><strong>Prepared on</strong><span>${formattedDate}</span></div>
          </div>
        </div>

        <div class="section">
          <h2>Welcome message</h2>
          <p>Thank you for choosing CPD Direct. This document confirms your professional order request. All content is generated locally on your device; no data is sent to external servers by this app.</p>
        </div>

        <div class="section">
          <h2>Company information</h2>
          <p><strong>Legal name:</strong> CPD DIRECT LIMITED</p>
          <p><strong>Focus:</strong> Activities and operations of associated holding companies</p>
          <p class="muted">No pricing is included in this document or in the app.</p>
        </div>

        <div class="section">
          <h2>Order summary</h2>
          <p><strong>Company track:</strong> ${escapeHtml(order.company)}</p>
          <p><strong>Preferred contact:</strong> ${escapeHtml(order.contactMethod || 'Email')}</p>
          <p><strong>Timeline:</strong> ${escapeHtml(order.deliveryTimeline || 'Standard')}</p>
          <p><strong>Requested services:</strong></p>
          <ul class="services">${servicesList}</ul>
          <p><strong>Special notes:</strong> ${escapeHtml(order.notes || 'None')}</p>
        </div>

        <div class="section">
          <h2>Profile (order contact)</h2>
          <p><strong>Icon:</strong> <span style="font-size:14px;">${avatarDisplay}</span></p>
          <p><strong>Name:</strong> ${escapeHtml(profile.fullName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(profile.email)}</p>
          <p><strong>Role:</strong> ${escapeHtml(profile.role || 'Not specified')}</p>
          <p><strong>Bio:</strong> ${escapeHtml(profile.bio || 'Not specified')}</p>
        </div>

        <div class="footer">
          <p>Thank you for your order request.</p>
          <p>For follow-up, use the in-app Contact page (email and hours) when you are back online if needed.</p>
        </div>
      </body>
    </html>
  `;

  const fileBase = `CPD_Direct_Order_${generatedAt.getFullYear()}-${String(generatedAt.getMonth() + 1).padStart(2, '0')}-${String(
    generatedAt.getDate()
  ).padStart(2, '0')}`;

  const result = await Print.printToFileAsync({
    html,
    base64: Platform.OS === 'web',
    width: 595,
    height: 842,
  });

  if (Platform.OS === 'web') {
    if (result.base64 && typeof document !== 'undefined') {
      const link = document.createElement('a');
      link.href = `data:application/pdf;base64,${result.base64}`;
      link.download = `${fileBase}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return { uri: result.uri, sharedViaSheet: true };
    }
    throw new Error('Unable to generate PDF in this browser.');
  }

  const sharingAvailable = await Sharing.isAvailableAsync();
  const shareOptions = Platform.select({
    ios: {
      mimeType: 'application/pdf' as const,
      dialogTitle: 'Save or share your order PDF',
      UTI: 'com.adobe.pdf',
    },
    android: {
      mimeType: 'application/pdf' as const,
      dialogTitle: 'Save or share your order PDF',
    },
    default: {
      mimeType: 'application/pdf' as const,
      dialogTitle: 'Save or share your order PDF',
    },
  });

  if (sharingAvailable) {
    await Sharing.shareAsync(result.uri, shareOptions);
    return { uri: result.uri, sharedViaSheet: true };
  }

  return { uri: result.uri, sharedViaSheet: false };
}
