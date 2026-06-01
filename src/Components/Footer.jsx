import React from 'react'
import { MdOutlineMail } from "react-icons/md"
import { SiWhatsapp } from "react-icons/si"
import { FaPhoneVolume } from "react-icons/fa6"
import { BsInstagram } from "react-icons/bs"
import { BiLogoLinkedin } from "react-icons/bi"
import { TiHeartFullOutline } from "react-icons/ti"
import { FaArrowUp } from "react-icons/fa"

function Footer() {
  return (
    <>
      <div
        className='container-fluid text-light position-relative'
        style={{
          background:
            'linear-gradient(180deg,#050816,#0b1124)',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          overflow: 'hidden',
          paddingTop: '20px',
          paddingBottom: '25px'
        }}
      >

        {/* GLOW EFFECT */}

        <div
          style={{
            position: 'absolute',
            width: '220px',
            height: '220px',
            background: '#00c3ff22',
            borderRadius: '50%',
            filter: 'blur(90px)',
            top: '-70px',
            right: '-40px'
          }}
        ></div>

        <div className='container position-relative'>

          {/* TITLE */}

          <div className='text-center mb-4'>

            <h1
              style={{
                fontWeight: '800',
                fontSize: '2.3rem',
                background:
                  'linear-gradient(to right,#00c3ff,#7b61ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Contact With Us
            </h1>

            <p
              style={{
                color: '#cbd5e1',
                maxWidth: '500px',
                margin: 'auto',
                lineHeight: '1.6',
                fontSize: '14px'
              }}
            >
              Let’s build your professional future together
              with premium resume experiences.
            </p>

          </div>

          {/* CONTACT CARDS */}

          <div className='row g-3 justify-content-center text-center'>

            {/* EMAIL */}

            <div className='col-md-4'>

              <div
                className='p-3 h-100'
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '22px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
                }}
              >

                <div
                  style={{
                    width: '55px',
                    height: '55px',
                    margin: 'auto',
                    borderRadius: '16px',
                    background:
                      'linear-gradient(135deg,#00c3ff,#7b61ff)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '24px',
                    marginBottom: '15px'
                  }}
                >
                  <MdOutlineMail />
                </div>

                <h4 style={{ fontSize: '20px' }}>
                  Email Us
                </h4>

                <p
                  style={{
                    color: '#cbd5e1',
                    fontSize: '14px',
                    marginBottom: '0'
                  }}
                >
                  resumebuilder@gmail.com
                </p>

              </div>

            </div>

            {/* PHONE */}

            <div className='col-md-4'>

              <div
                className='p-3 h-100'
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '22px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
                }}
              >

                <div
                  style={{
                    width: '55px',
                    height: '55px',
                    margin: 'auto',
                    borderRadius: '16px',
                    background:
                      'linear-gradient(135deg,#00c3ff,#7b61ff)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '24px',
                    marginBottom: '15px'
                  }}
                >
                  <FaPhoneVolume />
                </div>

                <h4 style={{ fontSize: '20px' }}>
                  Call Us
                </h4>

                <p
                  style={{
                    color: '#cbd5e1',
                    fontSize: '14px',
                    marginBottom: '0'
                  }}
                >
                  +91 9564856218
                </p>

              </div>

            </div>

            {/* SUPPORT */}

            <div className='col-md-4'>

              <div
                className='p-3 h-100'
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '22px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
                }}
              >

                <div
                  style={{
                    width: '55px',
                    height: '55px',
                    margin: 'auto',
                    borderRadius: '16px',
                    background:
                      'linear-gradient(135deg,#00c3ff,#7b61ff)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '24px',
                    marginBottom: '15px'
                  }}
                >
                  <SiWhatsapp />
                </div>

                <h4 style={{ fontSize: '20px' }}>
                  Support
                </h4>

                <p
                  style={{
                    color: '#cbd5e1',
                    fontSize: '14px',
                    marginBottom: '0'
                  }}
                >
                  Available 24/7
                </p>

              </div>

            </div>

          </div>

          {/* SOCIAL ICONS */}

          <div
            className='d-flex justify-content-center gap-3 mt-4 flex-wrap'
          >

            {[<SiWhatsapp />, <BsInstagram />, <BiLogoLinkedin />].map(
              (icon, index) => (
                <div
                  key={index}
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '15px',
                    background:
                      'rgba(255,255,255,0.08)',
                    border:
                      '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '22px',
                    cursor: 'pointer',
                    transition: '0.4s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      'translateY(-6px)'
                    e.currentTarget.style.background =
                      'linear-gradient(135deg,#00c3ff,#7b61ff)'
                    e.currentTarget.style.boxShadow =
                      '0 8px 20px rgba(0,195,255,0.35)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      'translateY(0px)'
                    e.currentTarget.style.background =
                      'rgba(255,255,255,0.08)'
                    e.currentTarget.style.boxShadow =
                      'none'
                  }}
                >
                  {icon}
                </div>
              )
            )}

          </div>

          {/* DIVIDER */}

          <div
            style={{
              height: '1px',
              background: 'rgba(255,255,255,0.08)',
              marginTop: '35px',
              marginBottom: '20px'
            }}
          ></div>

          {/* FOOTER BOTTOM */}

          <div
            className='d-flex flex-column flex-md-row justify-content-between align-items-center text-center gap-3'
          >

            <h5
              style={{
                color: '#cbd5e1',
                margin: '0',
                fontSize: '16px'
              }}
            >
              Designed & Built With{' '}
              <TiHeartFullOutline
                style={{
                  color: '#ff4d6d',
                  fontSize: '20px'
                }}
              />{' '}
              Using React
            </h5>

            <button
              style={{
                width: '45px',
                height: '45px',
                borderRadius: '15px',
                border: 'none',
                background:
                  'linear-gradient(135deg,#00c3ff,#7b61ff)',
                color: 'white',
                fontSize: '16px',
                boxShadow:
                  '0 8px 20px rgba(0,195,255,0.3)',
                transition: '0.4s'
              }}
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth'
                })
              }
            >
              <FaArrowUp />
            </button>

          </div>

        </div>
      </div>
    </>
  )
}

export default Footer