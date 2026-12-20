(() => {
  const cfg = window.BARBEONE_LEGAL || {};
  const required = ['providerName','taxId','physicalAddress','supportEmail','privacyEmail'];
  const ready = required.every((key) => String(cfg[key] || '').trim());
  window.BARBEONE_LEGAL_READY = ready;

  const values = {
    providerName: cfg.providerName || 'Identificação do fornecedor pendente',
    tradeName: cfg.tradeName || 'BarbeOne',
    taxId: cfg.taxId || 'Pendente',
    physicalAddress: cfg.physicalAddress || 'Pendente',
    supportEmail: cfg.supportEmail || 'Pendente',
    privacyEmail: cfg.privacyEmail || cfg.supportEmail || 'Pendente',
    supportPhone: cfg.supportPhone || 'Pendente',
    dpoName: cfg.dpoName || 'Não indicado / verificar enquadramento aplicável',
    termsVersion: cfg.termsVersion || '2026-09-23',
    privacyVersion: cfg.privacyVersion || '2026-09-23'
  };

  function fill() {
    document.querySelectorAll('[data-legal-field]').forEach((node) => {
      const key = node.getAttribute('data-legal-field');
      if (key in values) node.textContent = values[key];
    });
    document.querySelectorAll('[data-legal-email]').forEach((node) => {
      const key = node.getAttribute('data-legal-email') || 'supportEmail';
      const email = String(values[key] || '');
      if (email && email !== 'Pendente') node.setAttribute('href', `mailto:${email}`);
      else node.removeAttribute('href');
    });
    document.querySelectorAll('[data-legal-whatsapp]').forEach((node) => {
      const phone = String(cfg.supportWhatsApp || '').replace(/\D/g, '');
      if (phone) node.setAttribute('href', `https://wa.me/${phone}?text=${encodeURIComponent('Olá, preciso de atendimento do BarbeOne.')}`);
    });

    if (!ready && ['index','auth'].includes(document.body?.dataset?.page || '')) {
      const notice = document.createElement('div');
      notice.className = 'legal-readiness-banner';
      notice.setAttribute('role', 'alert');
      notice.innerHTML = '<b>Vendas novas temporariamente bloqueadas.</b> Complete a identificação legal do fornecedor em <code>legal-config.js</code> antes de comercializar o BarbeOne.';
      document.body.prepend(notice);
    }

    const signup = document.getElementById('signupForm');
    if (signup && !ready) {
      signup.addEventListener('submit', (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const toast = document.getElementById('toast');
        if (toast) {
          toast.textContent = 'Cadastro temporariamente bloqueado até concluir a identificação legal do fornecedor.';
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 5000);
        } else {
          alert('Cadastro temporariamente bloqueado até concluir a identificação legal do fornecedor.');
        }
      }, true);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill, { once: true });
  else fill();
})();
