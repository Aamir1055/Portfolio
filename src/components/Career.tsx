import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend Developer</h4>
                <h5>Cloud Native Compliance Mavien</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built RESTful APIs using Django & DRF
              Implemented authentication & security (JWT, validation)
              Optimized database queries and performance
              Collaborated with frontend teams for seamless integration
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Techno-Functional Consultant</h4>
                <h5>Credence Analytics</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed backend logic and APIs using JavaScript, Python, and SQL
              Optimized database queries for performance improvements
              Troubleshot and resolved client-reported issues
              Worked closely with business teams to customize solutions
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>MOIT (Money Ocean IT Technologies)</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Built BrokerEye for MT5 brokers to manage clients and review positions,
              orders, margin, and trading activity. Delivered internal applications
              including a brokerage management system, Dynamic HRMS, campaign
              management, and Worewire, a WhatsApp-style company messaging app.
              Worked across frontend, backend, and deployment to turn business
              requirements into working tools.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Website Development</h4>
                <h5>Independent projects</h5>
              </div>
            </div>
            <p>
              Built Sikho Market, a website for stock market webinars, and delivered
              a freelance website for Premier Mastectomy Vendors. See My Work for
              project details and links to the live websites.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
