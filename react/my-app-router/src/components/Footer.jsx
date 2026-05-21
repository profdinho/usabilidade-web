
const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Meu Portfólio. Todos os direitos reservados.</p>
      <p>
        <a href="mailto:prof.dinho.ti@gmail.com">prof.dinho.ti@gmail.com</a> |&nbsp;
        <a href="https://www.linkedin.com/in/edcleissonzanardi" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </p>
    </footer>
  );
};

export default Footer;