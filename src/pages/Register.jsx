import React from 'react'

const Register = () => {
    return (
        <div className='container py-5'>
            <div className='row g-5 align-items-start mb-5'>
                <div className='col-lg-7'>
                    <h2 className='fw-bold text-dark mb-3'>
                        Mange projects with ease
                        <span className='text-success'> ProMange</span>
                    </h2>

                    <p className='text-muted fs-5 mb-4'>
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptate modi nulla vitae molestiae maiores voluptates?
                    </p>

                    <p className='text-muted fs-5 mb-4'>
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptate modi nulla vitae molestiae maiores voluptates?
                    </p>

                    <div className='d-flex gap-3 mt-5'>
                        <button className='btn btn-outline-success px-4 py-2'>Learn More</button>
                        <button className='btn btn-success px-4 py-2'>Start Now</button>
                    </div>
                </div>

                <div className='col-lg-5'>
                    <div className='p-4 border rounded shadow-sm bg-white'>
                        <h4 className='text-center fw-bold mb-4'>Register Now</h4>

                        <form>
                            <div className='mb-4'>
                                <label className="form-label fw-semibold">Full Name</label>
                                <input type="text" className='form-control form-control-lg' />
                            </div>

                            <div className='mb-4'>
                                <label className="form-label fw-semibold">Email</label>
                                <input type="email" className='form-control form-control-lg' />
                            </div>
                            <div className='mb-4'>
                                <label className="form-label fw-semibold">Phone</label>
                                <input type="Number" className='form-control form-control-lg' />
                            </div>
                            <div className='mb-4'>
                                <label className="form-label fw-semibold">Select plan</label>
                                <select name="" id="" className='form-select form-select-lg'>
                                    <option>Free Plan</option>
                                    <option>Pro Plan</option>
                                    <option>EnterPlan</option>
                                </select>
                            </div>
                            <button className='btn btn-success w-100 py-2 fs-5'>Register Now</button>
                        </form>
                    </div>
                </div>

            </div>
            <div className='text-center mb-4'>
                <h3 className='fw-bold mb-3'>Unloack Your Project Power</h3>
                <p text-muted fs-6 mb-4> Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi modi iusto qui, dolore impedit, libero nemo ea deleniti cupiditate, accusamus nihil ipsam?</p>
            </div>
            <div className='row g-4'>
                <div className='col-md-3'>
                    <div className='card h-100  shadow-sm p-2'>
                        <img src="https://plus.unsplash.com/premium_photo-1661414677818-198b56820068?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className='card-img-top' />
                        <div className='card-body'>
                            <h6 className='fw-bold mb-1'>Smart Planing</h6>
                            <p className='text-muted small mb-0'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, enim?</p>
                        </div>
                    </div>
                </div>
                 <div className='col-md-3'>
                    <div className='card h-100  shadow-sm p-2'>
                        <img src="https://images.unsplash.com/photo-1676276383601-c9aa255b1ac3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className='card-img-top' />
                        <div className='card-body'>
                            <h6 className='fw-bold mb-1'>Creative Boreads</h6>
                            <p className='text-muted small mb-0'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, enim?</p>
                        </div>
                    </div>
                </div>
                 <div className='col-md-3'>
                    <div className='card h-100  shadow-sm p-2'>
                        <img  src="https://plus.unsplash.com/premium_photo-1661769800950-a36da6a69d44?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className='card-img-top'  />

                        <div className='card-body'>
                            <h6 className='fw-bold mb-1'>Collabration</h6>
                            <p className='text-muted small mb-0'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, enim?</p>
                        </div>
                    </div>
                </div>
                 <div className='col-md-3'>
                    <div className='card h-100  shadow-sm p-2'>
                        <img  src="https://plus.unsplash.com/premium_photo-1664302004020-a69eec567967?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className='card-img-top'  />

                        <div className='card-body'>
                            <h6 className='fw-bold mb-1'>AI Support</h6>
                            <p className='text-muted small mb-0'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, enim?</p>
                        </div>
                    </div>
                </div>

            </div>
            
        </div>
    )
}

export default Register
