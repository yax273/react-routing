import React from 'react'

const Services = () => {
  return (
    <div>
      <section className='py-5 text-center text-white position-relative'
      style={{backgroundImage:"url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        backgroundSize:"cover",
        backgroundPosition:"center",
        height:"350px",
        filter:"brightness(50%)"
      }}>
        <h2 className='fw-bold display-6 mt-5'> OUR SERVICES</h2>

      </section>
      <div className='container position-relative' style={{marginTop:"-120"}}
      >
        <div className='row justify-content-center'>
            <div className='col-md-3 col-sm-6 mb-4'>
                <div className='card border-0 shadow-lg p-3 text-center rounded-4'>
                   <i className='bi bi-bicycle fs-1 text-success'/> 
                   <h5 className='fw-bold mt-3'>Work Outs</h5>
                   <p className='text-muted' style={{fontSize:"14px"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae fugit earum iste ratione animi expedita at quisquam, placeat itaque omnis optio consectetur eius </p>
                   <a href="" className='fw-bold text-success'>More</a>
                </div>
            </div>
             <div className='col-md-3 col-sm-6 mb-4'>
                <div className='card border-0 shadow-lg p-3 text-center rounded-4'>
                   <i class="bi bi-people  fs-1 text-success"></i>
                   <h5 className='fw-bold mt-3'>community</h5>
                   <p className='text-muted' style={{fontSize:"14px"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae fugit earum iste ratione animi expedita at quisquam, placeat itaque omnis optio consectetur eius </p>
                   <a href="" className='fw-bold text-success'>More</a>
                </div>
            </div>
              <div className='col-md-3 col-sm-6 mb-4'>
                <div className='card border-0 shadow-lg p-3 text-center rounded-4'>
                   <i class="bi bi-award fs-1 text-success"></i>
                   <h5 className='fw-bold mt-3'>Membership</h5>
                   <p className='text-muted' style={{fontSize:"14px"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae fugit earum iste ratione animi expedita at quisquam, placeat itaque omnis optio consectetur eius </p>
                   <a href="" className='fw-bold text-success'>More</a>
                </div>
            </div>
             <div className='col-md-3 col-sm-6 mb-4'>
                <div className='card border-0 shadow-lg p-3 text-center rounded-4'>
                   <i class="bi bi-calendar-date fs-1 text-success"></i>
                   <h5 className='fw-bold mt-3'>Events</h5>
                   <p className='text-muted' style={{fontSize:"14px"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae fugit earum iste ratione animi expedita at quisquam, placeat itaque omnis optio consectetur eius </p>
                   <a href="" className='fw-bold text-success'>More</a>
                </div>
            </div>
          


        </div>
        
      </div>
    </div>
  )
}

export default Services;
 