import React from 'react'
import { Row, Col } from 'react-bootstrap'
import Card from 'react-bootstrap/Card'
import { LuFiles } from "react-icons/lu"
import { IoMdDownload } from "react-icons/io"
import { Link } from 'react-router-dom'
import { FaArrowRight } from "react-icons/fa6"

function ResumeInstructions() {
  return (
    <>
      <div
        className='container-fluid py-5'
        style={{
          minHeight: '100vh',
          background:
            'linear-gradient(180deg,#050816,#0b1124)',
          overflow: 'hidden',
          position: 'relative'
        }}
      >

        {/* GLOW EFFECTS */}

        <div
          style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            background: '#00c3ff22',
            borderRadius: '50%',
            filter: 'blur(100px)',
            top: '-80px',
            left: '-60px'
          }}
        ></div>

        <div
          style={{
            position: 'absolute',
            width: '250px',
            height: '250px',
            background: '#7b61ff22',
            borderRadius: '50%',
            filter: 'blur(100px)',
            bottom: '-70px',
            right: '-50px'
          }}
        ></div>

        <div className='container position-relative'>

          {/* HEADING */}

          <div className='text-center mb-5'>

            <h1
              style={{
                fontWeight: '800',
                fontSize: '3rem',
                background:
                  'linear-gradient(to right,#00c3ff,#7b61ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Create A Job Winning Resume
            </h1>

            <p
              style={{
                color: '#cbd5e1',
                maxWidth: '650px',
                margin: 'auto',
                lineHeight: '1.8',
                fontSize: '16px'
              }}
            >
              Build professional ATS-friendly resumes in minutes
              with premium modern templates and easy steps.
            </p>

          </div>

          {/* CARDS */}

          <Row className='g-4 justify-content-center'>

            {/* STEP 1 */}

            <Col sm={12} md={6} lg={5}
              className='d-flex justify-content-center'
            >

              <Card
                className='text-center p-4 border-0'
                style={{
                  width: '100%',
                  maxWidth: '380px',
                  minHeight: '320px',
                  background: 'rgba(255,255,255,0.06)',
                  border:
                    '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '30px',
                  boxShadow:
                    '0 10px 30px rgba(0,0,0,0.25)',
                  transition: '0.4s'
                }}
              >

                <Card.Body
                  className='d-flex flex-column justify-content-center align-items-center'
                >

                  <div
                    style={{
                      width: '85px',
                      height: '85px',
                      borderRadius: '25px',
                      background:
                        'linear-gradient(135deg,#00c3ff,#7b61ff)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginBottom: '25px',
                      boxShadow:
                        '0 8px 25px rgba(0,195,255,0.35)'
                    }}
                  >
                    <LuFiles
                      style={{
                        fontSize: '42px',
                        color: 'white'
                      }}
                    />
                  </div>

                  <Card.Title>
                    <h2
                      style={{
                        color: 'white',
                        fontWeight: '700'
                      }}
                    >
                      Add Your Information
                    </h2>
                  </Card.Title>

                  <Card.Text
                    style={{
                      color: '#cbd5e1',
                      lineHeight: '1.8',
                      fontSize: '15px'
                    }}
                  >
                    Add your details easily with
                    professional pre-written examples
                    for every section.
                  </Card.Text>

                  <div
                    style={{
                      marginTop: '15px',
                      padding: '10px 24px',
                      borderRadius: '30px',
                      background:
                        'rgba(255,255,255,0.08)',
                      color: '#00c3ff',
                      fontWeight: '700'
                    }}
                  >
                    Step 1
                  </div>

                </Card.Body>

              </Card>

            </Col>

            {/* STEP 2 */}

            <Col sm={12} md={6} lg={5}
              className='d-flex justify-content-center'
            >

              <Card
                className='text-center p-4 border-0'
                style={{
                  width: '100%',
                  maxWidth: '380px',
                  minHeight: '320px',
                  background: 'rgba(255,255,255,0.06)',
                  border:
                    '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '30px',
                  boxShadow:
                    '0 10px 30px rgba(0,0,0,0.25)',
                  transition: '0.4s'
                }}
              >

                <Card.Body
                  className='d-flex flex-column justify-content-center align-items-center'
                >

                  <div
                    style={{
                      width: '85px',
                      height: '85px',
                      borderRadius: '25px',
                      background:
                        'linear-gradient(135deg,#00c3ff,#7b61ff)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginBottom: '25px',
                      boxShadow:
                        '0 8px 25px rgba(0,195,255,0.35)'
                    }}
                  >
                    <IoMdDownload
                      style={{
                        fontSize: '42px',
                        color: 'white'
                      }}
                    />
                  </div>

                  <Card.Title>
                    <h2
                      style={{
                        color: 'white',
                        fontWeight: '700'
                      }}
                    >
                      Download Resume
                    </h2>
                  </Card.Title>

                  <Card.Text
                    style={{
                      color: '#cbd5e1',
                      lineHeight: '1.8',
                      fontSize: '15px'
                    }}
                  >
                    Download your professional resume
                    instantly and start applying for
                    your dream jobs confidently.
                  </Card.Text>

                  <div
                    style={{
                      marginTop: '15px',
                      padding: '10px 24px',
                      borderRadius: '30px',
                      background:
                        'rgba(255,255,255,0.08)',
                      color: '#00c3ff',
                      fontWeight: '700'
                    }}
                  >
                    Step 2
                  </div>

                </Card.Body>

              </Card>

            </Col>

          </Row>

          {/* BUTTON */}

          <div className='text-center mt-5'>

            <Link
              to={'/form'}
              style={{
                textDecoration: 'none'
              }}
            >

              <button
                style={{
                  border: 'none',
                  padding: '15px 35px',
                  borderRadius: '50px',
                  background:
                    'linear-gradient(135deg,#00c3ff,#7b61ff)',
                  color: 'white',
                  fontWeight: '700',
                  fontSize: '17px',
                  boxShadow:
                    '0 10px 30px rgba(0,195,255,0.35)',
                  transition: '0.4s'
                }}
              >
                Let’s Start <FaArrowRight className='ms-2' />
              </button>

            </Link>

          </div>

        </div>
      </div>
    </>
  )
}

export default ResumeInstructions