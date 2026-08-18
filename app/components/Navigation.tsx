export function Navigation() {
    return (
      <nav>
        <div className="container nav-inner">
          <a href="#" className="logo">
            JAY<span>LEE</span>
          </a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact" className="nav-cta">
              Let's talk ↗
            </a>
          </div>
        </div>
      </nav>
    );
  }