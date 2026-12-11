import { useState } from "react";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";
import "./styles/Work.css";

const projects = [
  { title: "BrokerEye", category: "MT5 broker platform", description: "A platform used by MT5 brokers to manage clients and review their trading positions, margin, orders, and account activity in one place.", features: ["Client management", "Positions & orders", "Margin monitoring"], label: "Broker operations", mark: "BE", status: "Company project" },
  { title: "Sikho Market", category: "Stock market education", description: "A website for Sikho Market’s stock market webinars, helping visitors discover educational sessions and connect with the team.", features: ["Stock market webinars", "Education", "Public website"], label: "Learn. Explore. Grow.", mark: "SM", status: "Live website", link: "https://sikhomarket.com/" },
  { title: "Premier Mastectomy Vendors", category: "Freelance website", description: "A freelance website project for Premier Mastectomy Vendors, presenting the business, its services, and information for visitors.", features: ["Business website", "Service information", "Freelance delivery"], label: "Care, made accessible.", mark: "PMV", status: "Live website", link: "https://www.pmvofal.com/" },
  { title: "Brokerage Management System", category: "Internal business application", description: "An internal application built to support brokerage management and organize the company’s day-to-day brokerage workflows.", features: ["Brokerage operations", "Business workflows", "Internal application"], label: "Everyday operations", mark: "BM", status: "Internal project" },
  { title: "Dynamic HRMS", category: "Human resource management", description: "A complete internal HRMS built from the ground up, covering frontend, backend, and deployment to support the company’s HR workflows.", features: ["HR workflows", "Full-stack development", "Deployment"], label: "People & processes", mark: "HR", status: "Internal project" },
  { title: "Campaign Management", category: "Marketing operations", description: "An internal campaign and ads management system for tracking campaigns and supporting the company’s marketing operations.", features: ["Campaign tracking", "Ads management", "Marketing workflows"], label: "Campaigns, organized.", mark: "CM", status: "Internal project" },
  { title: "Worewire", category: "Internal team messaging", description: "A company messaging application that brings a familiar, WhatsApp-style communication experience to internal team conversations.", features: ["Team communication", "Company messaging", "Internal collaboration"], label: "Keep the team connected.", mark: "WW", status: "Internal project" },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const move = (direction: number) => setCurrentIndex(index => (index + direction + projects.length) % projects.length);

  return (
    <section className="work-section" id="work" aria-labelledby="work-heading">
      <div className="work-container section-container">
        <h2 id="work-heading">My <span>Work</span></h2>
        <p className="work-intro">Broker platforms, public websites, and internal tools built for real business needs.</p>
        <div className="carousel-wrapper" role="region" aria-roledescription="carousel" aria-label="Selected projects" onKeyDown={event => {
          if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        }}>
          <div className="carousel-track-container">
            <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {projects.map((project, index) => (
                <div className="carousel-slide" key={project.title} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${projects.length}: ${project.title}`} aria-hidden={index !== currentIndex}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number"><h3>{String(index + 1).padStart(2, "0")}</h3></div>
                      <div className="carousel-details">
                        <p className="carousel-category">{project.category}</p>
                        <h4>{project.title}</h4>
                        <p className="project-description">{project.description}</p>
                        <div className="project-tags">{project.features.map(feature => <span key={feature}>{feature}</span>)}</div>
                        {project.link ? <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer" tabIndex={index === currentIndex ? 0 : -1}>Visit website <MdArrowOutward aria-hidden="true" /></a> : <p className="project-private">{project.status} · No public demo</p>}
                      </div>
                    </div>
                    <div className={`project-cover project-cover-${index}`} aria-hidden="true">
                      <div className="project-cover-top"><span>PROJECT / {String(index + 1).padStart(2, "0")}</span><span>{project.status}</span></div>
                      <div className="project-monogram">{project.mark}</div>
                      <div className="project-cover-bottom"><span>{project.label}</span><MdArrowOutward /></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="project-navigation">
            <p aria-live="polite" aria-atomic="true">{String(currentIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} <span>{projects[currentIndex].title}</span></p>
            <div className="carousel-dots">{projects.map((project, index) => <button key={project.title} className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""}`} onClick={() => setCurrentIndex(index)} aria-label={`Show ${project.title}`} aria-current={index === currentIndex ? "true" : undefined} />)}</div>
            <div className="project-arrows"><button className="carousel-arrow" onClick={() => move(-1)} aria-label="Previous project"><MdArrowBack /></button><button className="carousel-arrow" onClick={() => move(1)} aria-label="Next project"><MdArrowForward /></button></div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Work;
