// ---------- Obtener parámetros de URL ----------
const params = new URLSearchParams(window.location.search);
const encodedProduct = params.get('product') || '';
const productId = params.get('id');

// ---------- Configurar botón Back ----------
const backBtn = document.getElementById('backBtn');

backBtn.addEventListener('click', (e) => {
  e.preventDefault();
  window.history.back();
});


// ---------- Selección de tipo de envío ----------
const deliverySelect = document.getElementById('deliveryType');
const formContainer = document.getElementById('checkoutForm');

// Función para crear un input
function createInput({ label, id, type = 'text', placeholder = '' }) {
  const wrapper = document.createElement('div');
  wrapper.className = 'form-group';

  const lab = document.createElement('label');
  lab.htmlFor = id;
  lab.textContent = label;

  const input = document.createElement('input');
  input.type = type;
  input.id = id;
  input.placeholder = placeholder;
  input.required = true;

  if (id.toLowerCase().includes('email')) {
    input.type = 'email';
    input.placeholder = "Tuemail@gmail.com";
  }

  if (id.toLowerCase().includes('celular')) {
  input.type = 'tel';
  input.placeholder = 'Tu número (sin cod. de área)';
}


  wrapper.appendChild(lab);
  wrapper.appendChild(input);

  return wrapper;
}

// Función para renderizar el formulario según tipo
function renderForm(type) {
  formContainer.innerHTML = ''; // limpiar contenido anterior

  if (type === 'domicilio') {
    const fields = [
      { label: 'Nombre y Apellido', id: 'Nombre' },
      { label: 'Provincia', id: 'Provincia' },
      { label: 'Localidad', id: 'Ciudad' },
      { label: 'Dirección', id: 'Dirección' },
      { label: 'Código Postal', id: 'Codigo Postal' },
      { label: 'Correo Electrónico', id: 'email', type: 'email' },
      { label: 'Código de Área', id: 'Cod. Area' },
      { label: 'Celular', id: 'Celular' },
    ];
    fields.forEach(f => formContainer.appendChild(createInput(f)));

  } else if (type === 'sucursal') {
    const fields = [
      { label: 'Nombre y Apellido', id: 'Nombre' },
      { label: 'Provincia', id: 'Provincia' },
      { label: 'Sucursal de Destino', id: 'branch' },
      { label: 'Correo Electrónico', id: 'email', type: 'email' },
      { label: 'Código de Área', id: 'Cod. Area' },
      { label: 'Celular', id: 'Celular' },
    ];
    fields.forEach(f => formContainer.appendChild(createInput(f)));
  }

  // =========================
  // 👇 ACÁ: los inputs YA existen
  // =========================

  // Recuperar datos guardados
  const saved = localStorage.getItem('checkoutData');
  if (saved) {
    const data = JSON.parse(saved);
    formContainer.querySelectorAll('input').forEach(input => {
      if (data[input.id]) {
        input.value = data[input.id];
      }
    });
  }

  // Guardar mientras escribe
  formContainer.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', saveFormData);
  });

  // Micro-copy antes del botón
  const hint = document.createElement('p');
  hint.className = 'checkout-hint';
  hint.textContent = 'Estás a un paso de confirmar tu compra.';
  formContainer.appendChild(hint);

  // Botón submit
  const submitBtn = document.createElement('button');
  submitBtn.type = 'submit';
  submitBtn.textContent = 'Comprar Via WhatsApp';
  submitBtn.className = 'cta disabled';
  submitBtn.disabled = true;
  formContainer.appendChild(submitBtn);

  // Activar botón solo si todos los inputs están completos
  function checkFormCompletion() {
    const inputs = formContainer.querySelectorAll('input');
    const allFilled = [...inputs].every(i => i.value.trim() !== '');
    submitBtn.disabled = !allFilled;
    submitBtn.classList.toggle('disabled', !allFilled);
  }

  // Escuchar cambios para habilitar botón
  formContainer.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', checkFormCompletion);
  });

  // Check inicial (por datos restaurados)
  checkFormCompletion();
}

function saveFormData() {
  const data = {};
  formContainer.querySelectorAll('input').forEach(input => {
    data[input.id] = input.value;
  });
  localStorage.setItem('checkoutData', JSON.stringify(data));
}


// Renderizar formulario si ya hay valor
if (deliverySelect.value) renderForm(deliverySelect.value);

// Cambiar formulario al cambiar selector
deliverySelect.addEventListener('change', () => renderForm(deliverySelect.value));

// ---------- Manejar envío ----------
formContainer.addEventListener('submit', (e) => {
  e.preventDefault();
  const submitBtn = formContainer.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Redirigiendo…';
  submitBtn.disabled = true;

  const formData = {};
  formContainer.querySelectorAll('input').forEach(input => {
    formData[input.id] = input.value.trim();
  });

  // Validar campos
  for (const key in formData) {
    if (!formData[key]) {
      alert('Por favor completa todos los campos.');
      return;
    }
  }

  // Construir mensaje
  let message = `Hola! Quiero comprar: ${encodedProduct}%0A`;
  message += `Tipo de envío: ${deliverySelect.value}%0A`;
  for (const key in formData) {
    message += `${key.charAt(0).toUpperCase() + key.slice(1)}: ${formData[key]}%0A`;
  }

  // Abrir WhatsApp
  const whatsappNumber = '5492284540990';
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;
  window.open(whatsappURL, '_blank');

  document.getElementById('fallback-message').style.display = 'block';

  
});
// ---------- INFO PANEL ----------
const infoToggle = document.getElementById('infoToggle');
const infoPanel = document.getElementById('infoPanel');
const closeInfo = document.getElementById('closeInfo');
const infoOverlay = document.getElementById('infoOverlay');

function openInfo() {
  infoPanel.classList.add('active');
  infoOverlay.classList.add('active');
}

function closeInfoPanel() {
  infoPanel.classList.remove('active');
  infoOverlay.classList.remove('active');
}

infoToggle.addEventListener('click', openInfo);
closeInfo.addEventListener('click', closeInfoPanel);
infoOverlay.addEventListener('click', closeInfoPanel);

