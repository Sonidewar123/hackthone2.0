// app.js – minimal ClearDose demo logic
// Assumes index.html includes Tesseract.js via CDN

document.addEventListener('DOMContentLoaded', () => {
  const imageInput = document.getElementById('image-input');
  const ocrSection = document.getElementById('ocr-section');
  const scheduleSection = document.getElementById('schedule-section');
  const ocrStatus = document.getElementById('ocr-status');
  const ocrResult = document.getElementById('ocr-result');
  const confirmBtn = document.getElementById('confirm-btn');
  const scheduleView = document.getElementById('schedule-view');
  const enableRemindersBtn = document.getElementById('enable-reminders-btn');

  // Helper to create an editable card for a line of OCR text
  function createCard(text) {
    const card = document.createElement('div');
    card.className = 'card';
    const label = document.createElement('label');
    label.textContent = 'Extracted text:';
    const input = document.createElement('input');
    input.type = 'text';
    input.value = text;
    card.appendChild(label);
    card.appendChild(input);
    return card;
  }

  // Step 1 – image selected
  imageInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    // Show OCR section
    ocrSection.classList.remove('hidden');
    ocrStatus.textContent = 'Running OCR…';
    // Run Tesseract.js on the image
    const { data: { text } } = await Tesseract.recognize(file, 'eng', {
      logger: m => {
        // Simple progress logger
        if (m.status === 'recognizing text') {
          ocrStatus.textContent = `OCR progress: ${(m.progress * 100).toFixed(0)}%`;
        }
      }
    });
    // Split into lines and create editable cards
    const lines = text.trim().split('\n').filter(l => l.trim().length > 0);
    ocrResult.innerHTML = '';
    lines.forEach(line => {
      const card = createCard(line);
      ocrResult.appendChild(card);
    });
    ocrStatus.textContent = 'OCR complete – review fields.';
    confirmBtn.disabled = false;
  });

  // Step 2 – confirm all edited fields
  confirmBtn.addEventListener('click', () => {
    const cards = ocrResult.querySelectorAll('.card input');
    const confirmedLines = Array.from(cards).map(inp => inp.value.trim()).filter(v => v);
    // Simple schedule view – just list lines as a schedule placeholder
    scheduleView.innerHTML = '';
    confirmedLines.forEach((line, i) => {
      const div = document.createElement('div');
      div.textContent = `• ${line}`;
      scheduleView.appendChild(div);
    });
    scheduleSection.classList.remove('hidden');
  });

  // Step 3 – enable reminders (placeholder)
  enableRemindersBtn.addEventListener('click', async () => {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      alert('Notification permission denied.');
      return;
    }
    // Demonstration: fire a test notification after 3 seconds
    setTimeout(() => {
      new Notification('ClearDose Reminder', {
        body: 'Time for your medication (demo).',
        silent: false
      });
    }, 3000);
    alert('Reminder enabled – a test notification will appear shortly.');
  });
});
