import React from "react";

export default function HealthyLiving() {
  return (
    <div className="outer">
      <h2>HEALTHY LIVING</h2>
      <div className="container1">
        <div className="card">
          <a href="https://www.medicalnewstoday.com/articles/154543">
            {/* yahan tum apna base64 ya koi bhi image rakh sakti ho */}
            <img
              src="https://via.placeholder.com/200"
              alt="Mental Health"
            />
            <p>Mental Health</p>
          </a>
        </div>

        <div className="card">
          <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6113593/">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAW7vokOB-BHBHZeRXg3prxuAHUWK-d2Fiig&s"
              alt="Diet & Weight Management"
            />
            <p>Diet & Weight Management</p>
          </a>
        </div>

        <div className="card">
          <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9082353/">
            <img
              src="https://i.pinimg.com/736x/de/b1/e4/deb1e4c1fbf02015252cfc701bcbd4ce.jpg"
              alt="Sex & Relationships"
            />
            <p>Sex & Relationships</p>
          </a>
        </div>

        <div className="card">
          <a href="https://www.health.harvard.edu/staying-healthy/yoga-benefits-beyond-the-mat">
            <img
              src="https://via.placeholder.com/200"
              alt="Yoga & Well-being"
            />
            <p>Yoga & Well-being</p>
          </a>
        </div>

        <div className="card">
          <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9367862/">
            <img
              src="https://img.freepik.com/premium-vector/cartoon-people-characters-crowd_11460-18855.jpg?semt=ais_hybrid"
              alt="Healthy Surrounding"
            />
            <p>Healthy Surrounding</p>
          </a>
        </div>

        <div className="card">
          <a href="https://www.nia.nih.gov/health/healthy-aging/what-do-we-know-about-healthy-aging">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkUmntOX5XT6LVK531L_P_IIEJPFqM_WRGNA&s"
              alt="Healthy-Aging"
            />
            <p>Healthy-Aging</p>
          </a>
        </div>
      </div>
    </div>
  );
}
