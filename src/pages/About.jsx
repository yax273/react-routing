import React from 'react'

const About = () => {
  return (
    <div className="container my-5">
        <div className="row align-items-center">
            <div className="col-md-6 d-flex justify-content-center mb-4 mb-md-0">
                <div className="blob-shape">
                    <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Team" className="img-fluid" />
                </div>
            </div>
            <div className="col-md-6">
                <h2>About Us</h2>
                <h5 className="fw-bold">Who We Are</h5>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, at?</p>
               
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime, at.</p>
                <button className="btn btn-outline-success">READ MORE &rarr;</button>
            </div>
        </div>

        <section className="py-5">
            <div className="container">
              <h3 className="text-center fw-bold">
                Manage Project with <span className="text-success">ProMnage</span>
              </h3>  
              <p className="text-center text-secondary mb-5">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, illo.
              </p>

              <div className="row g-4">
                <div className="col-md-6">
                    <div className="p-4 rounded-4 shadow bg-dark text-white h-100">
                        <div className="d-flex justify-content-between">
                            <h4 className="fw-bold">ProMnage Essentials</h4>
                            <span className="badge bg-success mt-2">Weekend</span>
                        </div>
                        <p className="mt-3 mb-1">10th December, Saturday</p>
                        <p className="mb-1">10:00 AM to 12:00 PM</p>
                        <p className="mb-4">Online</p>
                        <button className="btn btn-success px-4 rounded-pill">
                          Enroll Now &rarr;
                        </button>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="p-4 rounded-4 shadow bg-white h-100">
                        <div className="d-flex justify-content-between">
                            <h4 className="fw-bold">Andvance Project Planning</h4>
                            <span className="badge bg-success mt-2">Weekend</span>
                        </div>
                        <p className="mt-3 mb-1">10th December, Saturday</p>
                        <p className="mb-1">10:00 AM to 12:00 PM</p>
                        <p className="mb-4">Online</p>
                        <button className="btn btn-success px-4 rounded-pill">
                          Enroll Now &rarr;
                        </button>
                    </div>
                </div>
              </div>

              <div className="row g-4 mt-1">
                <div className="col-md-6">
                    <div className="p-4 rounded-4 shadow bg-white h-100">
                        <div className="d-flex justify-content-between">
                            <h4 className="fw-bold">Team collaboration Mastery</h4>
                            <span className="badge bg-success mt-2">Weekend</span>
                        </div>
                        <p className="mt-3 mb-1">10th December, Saturday</p>
                        <p className="mb-1">10:00 AM to 12:00 PM</p>
                        <p className="mb-4">Online</p>
                        <button className="btn btn-success px-4 rounded-pill">
                          Enroll Now &rarr;
                        </button>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="p-4 rounded-4 shadow bg-dark text-white h-100">
                        <div className="d-flex justify-content-between">
                            <h4 className="fw-bold">Risk Management & Reporting</h4>
                            <span className="badge bg-success mt-2">Weekend</span>
                        </div>
                        <p className="mt-3 mb-1">10th December, Saturday</p>
                        <p className="mb-1">10:00 AM to 12:00 PM</p>
                        <p className="mb-4">Online</p>
                        <button className="btn btn-success px-4 rounded-pill">
                          Enroll Now &rarr;
                        </button>
                    </div>
                </div>
              </div>
            </div>
        </section>
    </div>
  )
}

export default About;
