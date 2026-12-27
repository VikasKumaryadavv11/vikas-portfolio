(() => {
  const form = document.querySelector('#contact-form') || document.querySelector('.contact-form');
  if (!form) return;

  const fields = [...form.querySelectorAll('input, textarea')];
  const status = form.querySelector('.form-status');
  const submitButton = form.querySelector('[type="submit"]');
  const WHATSAPP_NUMBER = '919580411027';

  const labelFor = (field) => ({
    name: 'Name',
    contact: 'Phone / Email',
    email: 'Phone / Email',
    message: 'Message'
  }[field.name] || field.name);

  const isValidContact = (value) => {
    const trimmed = value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const digits = trimmed.replace(/\D/g, '');
    const isPhone = /^[+\d][\d\s()-]*$/.test(trimmed) && digits.length >= 7 && digits.length <= 15;
    return isEmail || isPhone;
  };

  const validate = (field) => {
    const error = field.parentElement.querySelector('.field-error');
    const value = field.value.trim();
    let message = '';

    if (!value) {
      message = `${labelFor(field)} is required. Please fill this field.`;
    } else if ((field.name === 'contact' || field.name === 'email') && !isValidContact(value)) {
      message = 'Please enter a valid phone number or email address.';
    } else if (field.name === 'name' && value.length < 2) {
      message = 'Please enter your full name.';
    } else if (field.name === 'message' && value.length < 5) {
      message = 'Please write a little more in your message.';
    }

    if (error) error.textContent = message;
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  };

  fields.forEach((field) => {
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validate(field);
      if (status && status.classList.contains('error')) {
        status.textContent = '';
        status.className = 'form-status';
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = fields.map(validate);
    if (!results.every(Boolean)) {
      status.textContent = 'Please fill the highlighted fields correctly, then press Send on WhatsApp again.';
      status.className = 'form-status error';
      form.classList.remove('shake');
      // Restart the shake animation even on repeated invalid submits.
      void form.offsetWidth;
      form.classList.add('shake');
      const firstInvalid = fields.find((field) => field.getAttribute('aria-invalid') === 'true');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    const name = String(data.name || '').trim();
    const contact = String(data.contact || data.email || '').trim();
    const message = String(data.message || '').trim();

    const text = [
      'Namaste Vikas,',
      '',
      `Mera naam ${name} hai.`,
      `Mera phone/email: ${contact}`,
      '',
      message
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    status.textContent = '✅ Success! WhatsApp is opening with your message ready — just press Send there.';
    status.className = 'form-status success';
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Opening WhatsApp...';
    }

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    window.setTimeout(() => {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Send on WhatsApp <span>↗</span>';
      }
    }, 1500);
  });
})();
