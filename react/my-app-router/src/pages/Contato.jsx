import { useState } from 'react';

const Contato = () => {
  const [formData, setFormData] = useState({ nome: '', email: '', mensagem: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nome.trim()) newErrors.nome = 'Nome é obrigatório.';
    if (!formData.email.includes('@') || !formData.email.includes('.'))
      newErrors.email = 'Email inválido.';
    if (formData.mensagem.length < 10)
      newErrors.mensagem = 'Mensagem deve ter pelo menos 10 caracteres.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('Mensagem enviada!');
      setFormData({ nome: '', email: '', mensagem: '' });
      setErrors({});
    }
  };

  return (
    <main className="contato-main">
      <h1>Contato</h1>
      <p>Entre em contato preenchendo o formulário abaixo.</p>
      <form className="contato-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="nome">Nome:</label>
          <input id="nome" name="nome" value={formData.nome} onChange={handleChange} />
          {errors.nome && <span className="erro-msg">{errors.nome}</span>}
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} />
          {errors.email && <span className="erro-msg">{errors.email}</span>}
        </div>
        <div>
          <label htmlFor="mensagem">Mensagem:</label>
          <textarea id="mensagem" name="mensagem" value={formData.mensagem} onChange={handleChange} rows={5} />
          {errors.mensagem && <span className="erro-msg">{errors.mensagem}</span>}
        </div>
        <button type="submit" className="submit-btn">Enviar Mensagem</button>
      </form>
    </main>
  );
};

export default Contato;