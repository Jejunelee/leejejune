export function Marquee() {
    const items = [
      "Web Design",
      "Development",
      "Brand Experiences",
      "Digital Products",
    ];
  
    return (
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...items, ...items].map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>
      </div>
    );
  }