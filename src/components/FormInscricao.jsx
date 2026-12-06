import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { enviarInscricao } from '../utils/api';
import {
  confirmarInscricao,
  sucessoInscricao,
  confirmarLimpeza,
  ToastSwal,
} from '../utils/alertas';

export default function FormInscricao() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched' });

  // Campos válidos: confirmar -> enviar -> comemorar
  async function onSubmit(dados) {
    const resposta = await confirmarInscricao(dados);
    if (!resposta.isConfirmed) {
      toast.info('Sem problemas! Revise seus dados.');
      return;
    }

    try {
      await toast.promise(enviarInscricao(dados), {
        pending: 'Enviando inscrição...',
        success: { render: 'Inscrição enviada!', icon: '🚀' },
        error: { render: ({ data }) => data.message },
      });
      await sucessoInscricao(dados.nome);
      reset();
    } catch {
      // o erro já apareceu no toast
    }
  }

  // Algum campo inválido
  function onError(erros) {
    const quantidade = Object.keys(erros).length;
    toast.error(`Ops! ${quantidade} campo(s) com erro.`, { icon: '⚠️' });
  }

  // Botão Limpar
  async function limpar() {
    const resposta = await confirmarLimpeza();
    if (resposta.isConfirmed) {
      reset();
      ToastSwal.fire({ icon: 'success', title: 'Formulário limpo!' });
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit(onSubmit, onError)} noValidate>
      <div className="campo">
        <label htmlFor="nome">Nome completo</label>
        <input
          id="nome"
          type="text"
          className={errors.nome ? 'invalido' : ''}
          {...register('nome', {
            required: 'Informe seu nome',
            minLength: { value: 3, message: 'Mínimo de 3 caracteres' },
          })}
        />
        {errors.nome && <span className="erro">{errors.nome.message}</span>}
      </div>

      <div className="campo">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          className={errors.email ? 'invalido' : ''}
          {...register('email', {
            required: 'Informe seu e-mail',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'E-mail inválido' },
          })}
        />
        {errors.email && <span className="erro">{errors.email.message}</span>}
      </div>

      <div className="campo">
        <label htmlFor="idade">Idade</label>
        <input
          id="idade"
          type="number"
          className={errors.idade ? 'invalido' : ''}
          {...register('idade', {
            required: 'Informe sua idade',
            valueAsNumber: true,
            min: { value: 16, message: 'Idade mínima: 16 anos' },
            max: { value: 100, message: 'Idade inválida' },
          })}
        />
        {errors.idade && <span className="erro">{errors.idade.message}</span>}
      </div>

      <div className="campo">
        <label htmlFor="trilha">Trilha</label>
        <select
          id="trilha"
          className={errors.trilha ? 'invalido' : ''}
          {...register('trilha', { required: 'Escolha uma trilha' })}
        >
          <option value="">Selecione...</option>
          <option value="React Básico">React Básico</option>
          <option value="React Avançado">React Avançado</option>
          <option value="Node.js">Node.js</option>
        </select>
        {errors.trilha && <span className="erro">{errors.trilha.message}</span>}
      </div>

      <div className="campo">
        <span className="rotulo">Turno</span>
        <div className="opcoes">
          <label>
            <input type="radio" value="Manhã" {...register('turno', { required: 'Escolha um turno' })} />
            Manhã
          </label>
          <label>
            <input type="radio" value="Noite" {...register('turno', { required: 'Escolha um turno' })} />
            Noite
          </label>
        </div>
        {errors.turno && <span className="erro">{errors.turno.message}</span>}
      </div>

      <div className="campo">
        <label className="check">
          <input type="checkbox" {...register('termos', { required: 'Você precisa aceitar os termos' })} />
          Li e aceito os termos do evento
        </label>
        {errors.termos && <span className="erro">{errors.termos.message}</span>}
      </div>

      <div className="botoes">
        <button type="button" className="secundario" onClick={limpar}>
          Limpar
        </button>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Inscrever-me'}
        </button>
      </div>
    </form>
  );
}
