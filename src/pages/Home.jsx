import React from 'react';

const Home = () => {
  return (
    <div className="container-fluid mt-4 p-0">
      <header
        className="text-center d-flex align-items-center justify-content-center position-relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1565728744382-61accd4aa148?q=80&w=1173&auto=format&fit=crop')",
          height: "80vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
        }}
      >
      
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.7)",
            zIndex: 2,
          }}
        ></div>

  
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row">
            <div className="col-lg-8 col-md-10 mx-auto">
              <h1>
                Manage Projects with Ease-proMange
              </h1>
              <p className="lead mb-4">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aspernatur, dicta.
              </p>
              <a href="" className='btn btn-success me-2'>Get Strated</a>
                            <a href="" className="btn btn-outline-light">Learn More</a>
            </div>
          </div>
        </div>
      </header>
     {/* secton2 */}
     <section className="py-5">
      <h2 className="mb-4 text-center">why Choose Us ?</h2>
      <div className="row">
      <div className="col-md-4 mb-3">
        <div className="card h-100">
          <div className="card-body text-center">
            <h3 className="card-title">Quality</h3>
            <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum reiciendis placeat rem asperiores, sit eius!</p>
          </div>
        </div>
        </div> 
          <div className="col-md-4 mb-3">
        <div className="card h-100">
          <div className="card-body text-center">
            <h3 className="card-title">Reliability</h3>
            <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum reiciendis placeat rem asperiores, sit eius!</p>
          </div>
        </div>
        </div>  
          <div className="col-md-4 mb-3">
        <div className="card h-100">
          <div className="card-body text-center">
            <h3 className="card-title">Support</h3>
            <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum reiciendis placeat rem asperiores, sit eius!</p>
          </div>
        </div>
        </div> 
      </div>
     </section>
     {/* secttion3 */}
     <section className="text-center py-5 bg-success text-white rounded">
      <h2>Get Started Today!</h2>
      <p className="mb-4">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Animi, ipsa.</p>
      <a href="/register" className="btn btn-light btn-lg">Register Now</a>
     </section>
    </div>
  );
};

export default Home;
