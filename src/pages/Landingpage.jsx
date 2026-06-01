import React from 'react'
import { Link } from 'react-router-dom'
import { Row, Col, Card } from 'react-bootstrap'
import { FaFileAlt, FaBriefcase, FaRocket, FaQuoteLeft } from 'react-icons/fa'

import bgImage1 from '../assets/Images/bg1.jpg'
import resumePic1 from '../assets/Images/resumeimage.png'
import bgimage2 from '../assets/Images/bg2.jpg'
import resumePic2 from '../assets/Images/bg3.jpg'

function Landingpage() {
  return (
    <>
      <style>{`

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        .landing-page{
          background: #050816;
          color: white;
          overflow-x: hidden;
        }

        /* HERO SECTION */

        .hero-section{
          min-height:100vh;
          background-image:
          linear-gradient(rgba(4,8,20,0.82),rgba(4,8,20,0.82)),
          url(${bgImage1});
          background-size:cover;
          background-position:center;
          background-attachment:fixed;
          position:relative;
        }

        .hero-glow{
          position:absolute;
          width:350px;
          height:350px;
          background:#00c3ff33;
          border-radius:50%;
          filter:blur(100px);
          top:10%;
          left:5%;
        }

        .hero-card{
          background: rgba(255,255,255,0.08);
          border:1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(12px);
          border-radius:30px;
          padding:60px 40px;
          box-shadow:0 0 40px rgba(0,195,255,0.15);
          z-index:2;
        }

        .hero-title{
          font-size:4rem;
          font-weight:800;
          background: linear-gradient(to right,#00c3ff,#7b61ff);
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .hero-subtitle{
          color:#d1d5db;
          font-size:1.2rem;
          line-height:1.8;
        }

        .hero-btn{
          background: linear-gradient(135deg,#00c3ff,#7b61ff);
          border:none;
          padding:14px 35px;
          border-radius:50px;
          color:white;
          font-weight:700;
          text-decoration:none;
          transition:0.4s;
          display:inline-block;
          margin-top:20px;
        }

        .hero-btn:hover{
          transform:translateY(-4px) scale(1.03);
          box-shadow:0 10px 30px rgba(0,195,255,0.4);
          color:white;
        }

        /* TOOLS SECTION */

        .section-title{
          font-size:3rem;
          font-weight:800;
          background: linear-gradient(to right,#00c3ff,#7b61ff);
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .premium-card{
          background: rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(10px);
          border-radius:28px;
          padding:30px;
          transition:0.4s;
          box-shadow:0 8px 30px rgba(0,0,0,0.25);
          height:100%;
        }

        .premium-card:hover{
          transform:translateY(-10px);
          border:1px solid #00c3ff;
          box-shadow:0 0 30px rgba(0,195,255,0.25);
        }

        .card-icon{
          width:70px;
          height:70px;
          border-radius:20px;
          background:linear-gradient(135deg,#00c3ff,#7b61ff);
          display:flex;
          justify-content:center;
          align-items:center;
          font-size:28px;
          margin-bottom:20px;
        }

        .premium-card h3{
          font-weight:700;
          margin-bottom:15px;
        }

        .premium-card p{
          color:#cbd5e1;
          line-height:1.8;
          text-align:justify;
        }

        .resume-image{
          width:90%;
          filter:drop-shadow(0px 0px 25px rgba(0,195,255,0.4));
          transition:0.4s;
        }

        .resume-image:hover{
          transform:scale(1.04);
        }

        /* PARALLAX */

        .parallax-section{
          height:70vh;
          background-image:
          linear-gradient(rgba(4,8,20,0.75),rgba(4,8,20,0.75)),
          url(${bgimage2});
          background-size:cover;
          background-position:center;
          background-attachment:fixed;
          display:flex;
          justify-content:center;
          align-items:center;
          text-align:center;
        }

        .parallax-section h1{
          font-size:4rem;
          font-weight:800;
          color:white;
        }

        /* TESTIMONIAL */

        .testimonial-section{
          background: linear-gradient(180deg,#050816,#0b1124);
        }

        .testimonial-card{
          background: rgba(255,255,255,0.06);
          border-radius:30px;
          padding:35px;
          border:1px solid rgba(255,255,255,0.08);
          box-shadow:0 8px 30px rgba(0,0,0,0.3);
        }

        .quote-icon{
          color:#00c3ff;
          font-size:45px;
          margin-bottom:20px;
        }

        .testimonial-card p{
          color:#d1d5db;
          line-height:1.9;
          text-align:justify;
        }

        .testimonial-title{
          color:#00c3ff;
          font-weight:700;
        }

        /* FOOTER */

        .footer{
          background:#030712;
          border-top:1px solid rgba(255,255,255,0.08);
        }

        .footer h5{
          color:#00c3ff;
          font-weight:700;
        }

        .footer p{
          color:#9ca3af;
        }

        /* RESPONSIVE */

        @media(max-width:768px){

          .hero-title{
            font-size:2.5rem;
          }

          .section-title{
            font-size:2.2rem;
          }

          .hero-card{
            padding:40px 20px;
          }

          .parallax-section h1{
            font-size:2.5rem;
          }
        }

      `}</style>

      <div className='landing-page'>

        {/* HERO */}

        <div className='container-fluid hero-section d-flex justify-content-center align-items-center'>

          <div className='hero-glow'></div>

          <div className='hero-card text-center col-lg-7 col-md-9 col-11'>

            <h1 className='hero-title mb-4'>
              Build Your Dream Resume
            </h1>

            <p className='hero-subtitle'>
              Create modern, professional and ATS-friendly resumes
              with stunning premium templates designed to impress recruiters.
            </p>

            <Link to={'./instruction'} className='hero-btn'>
              Create Resume
            </Link>

          </div>
        </div>

        {/* TOOLS */}

        <div className='container py-5'>

          <h1 className='section-title text-center mb-5'>
            Powerful Career Tools
          </h1>

          <Row className='g-4 align-items-center'>

            <Col lg={6}>

              <div className='premium-card mb-4'>
                <div className='card-icon'>
                  <FaFileAlt />
                </div>

                <h3>Professional Resume Builder</h3>

                <p>
                  Design elegant and modern resumes with premium layouts,
                  smart sections, and recruiter-friendly formatting.
                  Showcase your skills and experience beautifully.
                </p>
              </div>

              <div className='premium-card mb-4'>
                <div className='card-icon'>
                  <FaBriefcase />
                </div>

                <h3>Job Applications</h3>

                <p>
                  Apply confidently with personalized resumes and
                  optimized career documents crafted for every role.
                </p>
              </div>

              <div className='premium-card'>
                <div className='card-icon'>
                  <FaRocket />
                </div>

                <h3>Career Growth</h3>

                <p>
                  Build your professional identity and stand out in the
                  competitive job market with world-class resume designs.
                </p>
              </div>

            </Col>

            <Col lg={6} className='text-center'>
              <img
                src={resumePic1}
                alt='resume'
                className='resume-image'
              />
            </Col>

          </Row>
        </div>

        {/* PARALLAX */}

        <div className='parallax-section'>
          <div>
            <h1>Premium Resume Experience</h1>
            <p className='text-light mt-3'>
              Elegant • Modern • Professional
            </p>
          </div>
        </div>

        {/* TESTIMONIAL */}

        <div className='container-fluid testimonial-section py-5'>

          <div className='container'>

            <h1 className='section-title text-center mb-2'>
              Testimonials
            </h1>

            <h4 className='text-center text-light mb-5'>
              Trusted By Professionals Worldwide
            </h4>

            <Row className='align-items-center g-5'>

              <Col lg={6}>

                <div className='testimonial-card'>

                  <FaQuoteLeft className='quote-icon' />

                  <h3 className='testimonial-title mb-4'>
                    Success Stories
                  </h3>

                  <p>
                    Thousands of job seekers have transformed their careers
                    using our premium resume builder. Our templates are
                    crafted to make a lasting first impression.
                  </p>

                  <p>
                    From fresh graduates to experienced professionals,
                    users trust our platform to create visually stunning
                    and ATS-friendly resumes that help them land interviews faster.
                  </p>

                  <p>
                    The modern UI, professional layouts, and smooth experience
                    make resume creation simple, fast, and effective.
                  </p>

                </div>

              </Col>

              <Col lg={6} className='text-center'>
                <img
                  src={resumePic2}
                  alt='testimonial'
                  className='resume-image'
                />
              </Col>

            </Row>

          </div>
        </div>

        {/* FOOTER */}

        <div className='footer py-4 text-center'>
          <h5>Resume Builder</h5>
          <p className='mb-0'>
            Create Premium Resumes & Build Your Future
          </p>
        </div>

      </div>
    </>
  )
}

export default Landingpage