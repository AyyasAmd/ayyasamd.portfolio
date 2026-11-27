export default function Footer({ site }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>Built with React and Vite</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
