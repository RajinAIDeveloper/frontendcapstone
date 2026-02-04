import "./footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <small>
          © {new Date().getFullYear()} Little Lemon. Demo booking app for a
          course project.
        </small>
      </div>
    </footer>
  );
}

