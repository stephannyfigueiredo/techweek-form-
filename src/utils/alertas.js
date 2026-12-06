import Swal from 'sweetalert2';

// Estilo padrão de todos os alerts do projeto
const AlertaPadrao = Swal.mixin({
  customClass: {
    popup: 'alerta-popup',
    title: 'alerta-titulo',
    confirmButton: 'alerta-botao alerta-confirmar',
    cancelButton: 'alerta-botao alerta-cancelar',
  },
  buttonsStyling: false,
  reverseButtons: true,
});

// Toast do próprio SweetAlert2 (aviso pequeno no canto inferior)
export const ToastSwal = Swal.mixin({
  toast: true,
  position: 'bottom-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
});

// Segurança: impede que o texto digitado vire código HTML dentro do alert
function escapar(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function confirmarInscricao(dados) {
  return AlertaPadrao.fire({
    title: 'Confirme sua inscrição',
    icon: 'question',
    html: `
      <ul class="resumo">
        <li><b>Nome:</b> ${escapar(dados.nome)}</li>
        <li><b>E-mail:</b> ${escapar(dados.email)}</li>
        <li><b>Idade:</b> ${dados.idade} anos</li>
        <li><b>Trilha:</b> ${dados.trilha}</li>
        <li><b>Turno:</b> ${dados.turno}</li>
      </ul>`,
    showCancelButton: true,
    confirmButtonText: 'Confirmar',
    cancelButtonText: 'Corrigir',
  });
}

export function sucessoInscricao(nome) {
  return AlertaPadrao.fire({
    title: `Tudo certo, ${nome}!`,
    text: 'Sua vaga na TechWeek 2026 está garantida. Os detalhes foram enviados para o seu e-mail.',
    icon: 'success',
    iconColor: '#16a34a',
    confirmButtonText: 'Oba!',
    timer: 5000,
    timerProgressBar: true,
  });
}

export function confirmarLimpeza() {
  return AlertaPadrao.fire({
    title: 'Limpar o formulário?',
    text: 'Tudo o que você digitou será apagado.',
    icon: 'warning',
    iconColor: '#dc2626',
    showCancelButton: true,
    confirmButtonText: 'Sim, limpar',
    cancelButtonText: 'Cancelar',
    customClass: {
      popup: 'alerta-popup',
      title: 'alerta-titulo',
      confirmButton: 'alerta-botao alerta-perigo',
      cancelButton: 'alerta-botao alerta-cancelar',
    },
  });
}
