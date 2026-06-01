import React, { useState } from 'react'
import Steps from '../Components/Steps'
import Preview from '../Components/Preview'
import { Row , Col } from 'react-bootstrap'

function ResumeForm() {

  const [finished , setFinished] = useState(false)

  // USER INPUT STATES

  const [userInputs,setUserInputs]=React.useState({

    personaldata:{
      fullname:"",
      jobtitle:"",
      location:""
    },

    contactdata:{
      email:"",
      phone:"",
      github:"",
      linkedin:"",
      portfolio:""
    },

    educationaldetails:{
      coursename:"",
      collegename:"",
      university:"",
      passoutyear:""
    },

    professionaldata:{
      jobtype:"",
      companyname:"",
      companylocation:"",
      duration:""
    },

    skills:[],

    summary:""

  })

  const [resumeId,setResumeId]=useState(null)

  return (
    <>

      <style>{`

        .resume-form-page{

          min-height:100vh;

          background:
          linear-gradient(
            135deg,
            #020617 0%,
            #0f172a 35%,
            #111827 65%,
            #1e1b4b 100%
          );

          padding-top:30px;
          padding-bottom:30px;
        }

        .form-left-section{

          margin-bottom:20px;

        }

        .preview-right-section{

          margin-bottom:20px;

        }

        /* MOBILE */

        @media(max-width:768px){

          .resume-form-page{

            padding-left:10px;
            padding-right:10px;

          }

          .form-left-section{

            margin-bottom:25px;

          }

        }

      `}</style>

      <div className='container-fluid resume-form-page'>

        <Row className='justify-content-center align-items-start g-4'>

          {
            !finished &&

            <Col
              xs={12}
              lg={5}
              className='form-left-section'
            >

              <Steps
                userInputs={userInputs}
                setUserInputs={setUserInputs}
                setFinished={setFinished}
                finished={finished}
                setResumeId={setResumeId}
              />

            </Col>
          }

          <Col
            xs={12}
            lg={finished ? 10 : 7}
            className='preview-right-section'
          >

            <Preview
              userInputs={userInputs}
              setUserInputs={setUserInputs}
              finished={finished}
              resumeId={resumeId}
            />

          </Col>

        </Row>

      </div>

    </>
  )
}

export default ResumeForm