function Footer() {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="footer-inner">
        <span className="footer-label">Built by</span>
        <div className="footer-links">
          <a
            href="https://mohossam.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            id="footer-link-mohamed"
          >
            Mohamed Hossam
          </a>
          <span className="footer-separator">&</span>
          <a
            href="https://www.linkedin.com/in/mrwan-islam-77ba27380/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            id="footer-link-marwan"
          >
            Marwan Islam
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
