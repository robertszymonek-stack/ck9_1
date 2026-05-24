// Konfiguracja integracji z zewnętrznymi usługami.

// Google Tag Manager ID
export const GTM_ID = "GTM-568SGH24";

// Twilio Function URL do powiadomień SMS o nowym leadzie.
// Utwórz funkcję w panelu Twilio (instrukcja w TWILIO_INTEGRATION.md)
// i wklej tutaj jej publiczny URL, np.:
// "https://twoja-usluga-xxxx.twil.io/notify-lead"
//
// Jeśli pusty string — powiadomienie SMS nie będzie wysyłane (tylko mail przez Web3Forms).
export const TWILIO_WEBHOOK_URL = "https://czasklimy-notify-1355.twil.io/notify-lead";
