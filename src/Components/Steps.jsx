import React from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { addResumeApi } from '../services/allApi';
import Swal from 'sweetalert2'

const steps = [
  'Basic Information',
  'Contact Details',
  'Education Details',
  'Work Experience',
  'Skills & Certificates',
  'Review & Submit'
];

function Steps({
  userInputs,
  setUserInputs,
  setFinished,
  setResumeId
}) {

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const skillInput = React.useRef()

  // ADD SKILLS

  const addSkills = (inputVal) => {

    if (inputVal) {

      if (userInputs.skills.includes(inputVal)) {

        Swal.fire({
          title: 'Oops!',
          text: 'Skill Already Added!',
          icon: 'warning',
          confirmButtonColor: '#00c3ff'
        })

      }

      else {

        setUserInputs({
          ...userInputs,
          skills: [...userInputs.skills, inputVal]
        })

        skillInput.current.value = ""

      }

    }

  }

  // REMOVE SKILLS

  const removeSkill = (skill) => {

    setUserInputs({
      ...userInputs,
      skills:
        userInputs.skills.filter(
          item => item !== skill
        )
    })

  }

  // ADD RESUME

  const handleAddResume = async () => {

    const {
      fullname,
      jobtitle,
      location
    } = userInputs.personaldata

    if (fullname && jobtitle && location) {

      try {

        const res = await addResumeApi(userInputs)

        if (res?.status === 201) {

          setFinished(true)

          setResumeId(res?.data.id)

          Swal.fire({
            title: 'Success!',
            text: 'Resume Added Successfully!',
            icon: 'success',
            confirmButtonColor: '#00c3ff'
          })

        }

      }

      catch (err) {

        console.log(err)

        Swal.fire({
          title: 'Error!',
          text: 'Something Went Wrong!',
          icon: 'error',
          confirmButtonColor: '#00c3ff'
        })

      }

    }

    else {

      Swal.fire({
        title: 'Error!',
        text: 'Please Fill Required Fields!',
        icon: 'warning',
        confirmButtonColor: '#00c3ff'
      })

    }

  }

  const suggestedskills = [
    'React.js',
    'Angular',
    'Mongo DB',
    'Node.js',
    'Express.js',
    'JavaScript',
    'Python',
    'Django',
    'HTML',
    'CSS',
    'Bootstrap',
    'Github'
  ];

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {

    let newSkipped = skipped;

    if (isStepSkipped(activeStep)) {

      newSkipped = new Set(newSkipped.values());

      newSkipped.delete(activeStep);

    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);

    setSkipped(newSkipped);

  };

  const handleBack = () => {

    setActiveStep((prevActiveStep) => prevActiveStep - 1);

  };

  const handleSkip = () => {

    setActiveStep((prevActiveStep) => prevActiveStep + 1);

    setSkipped((prevSkipped) => {

      const newSkipped = new Set(prevSkipped.values());

      newSkipped.add(activeStep);

      return newSkipped;

    });

  };

  // RESET

  const handleReset = () => {

    setActiveStep(0);

    setUserInputs({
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

  };

  // STEP FORMS

  const inputStepForm = (step) => {

    switch (step){

      case 0 :

        return(
          <>
            <h2 className='form-title'>
              Personal Details
            </h2>

            <TextField
              label="Full Name"
              value={userInputs?.personaldata?.fullname}
              onChange={(e)=>
                setUserInputs({
                  ...userInputs,
                  personaldata:{
                    ...userInputs.personaldata,
                    fullname:e.target.value
                  }
                })
              }
              variant="outlined"
              fullWidth
              className='custom-input'
            />

            <TextField
              label="Job Title"
              value={userInputs?.personaldata?.jobtitle}
              onChange={(e)=>
                setUserInputs({
                  ...userInputs,
                  personaldata:{
                    ...userInputs.personaldata,
                    jobtitle:e.target.value
                  }
                })
              }
              variant="outlined"
              fullWidth
              className='custom-input'
            />

            <TextField
              label="Location"
              value={userInputs?.personaldata?.location}
              onChange={(e)=>
                setUserInputs({
                  ...userInputs,
                  personaldata:{
                    ...userInputs.personaldata,
                    location:e.target.value
                  }
                })
              }
              variant="outlined"
              fullWidth
              className='custom-input'
            />
          </>
        )

      case 1 :

        return (
          <>
            <h2 className='form-title'>
              Contact Details
            </h2>

            <TextField
              label="Email"
              value={userInputs?.contactdata?.email}
              onChange={(e)=>
                setUserInputs({
                  ...userInputs,
                  contactdata:{
                    ...userInputs.contactdata,
                    email:e.target.value
                  }
                })
              }
              variant="outlined"
              fullWidth
              className='custom-input'
            />

            <TextField
              label="Phone Number"
              value={userInputs?.contactdata?.phone}
              onChange={(e)=>
                setUserInputs({
                  ...userInputs,
                  contactdata:{
                    ...userInputs.contactdata,
                    phone:e.target.value
                  }
                })
              }
              variant="outlined"
              fullWidth
              className='custom-input'
            />

            <TextField
              label="GitHub Profile Link"
              value={userInputs?.contactdata?.github}
              onChange={(e)=>
                setUserInputs({
                  ...userInputs,
                  contactdata:{
                    ...userInputs.contactdata,
                    github:e.target.value
                  }
                })
              }
              variant="outlined"
              fullWidth
              className='custom-input'
            />

            <TextField
              label="LinkedIn Profile Link"
              value={userInputs?.contactdata?.linkedin}
              onChange={(e)=>
                setUserInputs({
                  ...userInputs,
                  contactdata:{
                    ...userInputs.contactdata,
                    linkedin:e.target.value
                  }
                })
              }
              variant="outlined"
              fullWidth
              className='custom-input'
            />
          </>
        )

        case 2:

return (
  <>
    <h2 className='form-title'>
      Educational Details
    </h2>

    <TextField
      label="Course Name"
      value={userInputs?.educationaldetails?.coursename}
      onChange={(e)=>
        setUserInputs({
          ...userInputs,
          educationaldetails:{
            ...userInputs.educationaldetails,
            coursename:e.target.value
          }
        })
      }
      variant="outlined"
      fullWidth
      className='custom-input'
    />

    <TextField
      label="College Name"
      value={userInputs?.educationaldetails?.collegename}
      onChange={(e)=>
        setUserInputs({
          ...userInputs,
          educationaldetails:{
            ...userInputs.educationaldetails,
            collegename:e.target.value
          }
        })
      }
      variant="outlined"
      fullWidth
      className='custom-input'
    />

    <TextField
      label="University"
      value={userInputs?.educationaldetails?.university}
      onChange={(e)=>
        setUserInputs({
          ...userInputs,
          educationaldetails:{
            ...userInputs.educationaldetails,
            university:e.target.value
          }
        })
      }
      variant="outlined"
      fullWidth
      className='custom-input'
    />

    <TextField
      label="Year Of Passout"
      value={userInputs?.educationaldetails?.passoutyear}
      onChange={(e)=>
        setUserInputs({
          ...userInputs,
          educationaldetails:{
            ...userInputs.educationaldetails,
            passoutyear:e.target.value
          }
        })
      }
      variant="outlined"
      fullWidth
      className='custom-input'
    />
  </>
)

case 3:

return (
  <>
    <h2 className='form-title'>
      Professional Details
    </h2>

    <TextField
      label="Job / Internship"
      value={userInputs?.professionaldata?.jobtype}
      onChange={(e)=>
        setUserInputs({
          ...userInputs,
          professionaldata:{
            ...userInputs.professionaldata,
            jobtype:e.target.value
          }
        })
      }
      variant="outlined"
      fullWidth
      className='custom-input'
    />

    <TextField
      label="Company Name"
      value={userInputs?.professionaldata?.companyname}
      onChange={(e)=>
        setUserInputs({
          ...userInputs,
          professionaldata:{
            ...userInputs.professionaldata,
            companyname:e.target.value
          }
        })
      }
      variant="outlined"
      fullWidth
      className='custom-input'
    />

    <TextField
      label="Company Location"
      value={userInputs?.professionaldata?.companylocation}
      onChange={(e)=>
        setUserInputs({
          ...userInputs,
          professionaldata:{
            ...userInputs.professionaldata,
            companylocation:e.target.value
          }
        })
      }
      variant="outlined"
      fullWidth
      className='custom-input'
    />

    <TextField
      label="Duration"
      value={userInputs?.professionaldata?.duration}
      onChange={(e)=>
        setUserInputs({
          ...userInputs,
          professionaldata:{
            ...userInputs.professionaldata,
            duration:e.target.value
          }
        })
      }
      variant="outlined"
      fullWidth
      className='custom-input'
    />
  </>
)

      case 4 :

        return (
          <>
            <h2 className='form-title'>
              Skills
            </h2>

            <div className='skill-box'>

              <input
                type="text"
                ref={skillInput}
                className='form-control skill-input'
                placeholder='Enter Skill'
              />

              <Button
                variant='contained'
                onClick={()=>
                  addSkills(skillInput.current.value)
                }
                className='add-btn'
              >
                ADD
              </Button>

            </div>

            <h5 className='suggest-title'>
              Suggestions
            </h5>

            <div className='suggestion-box'>

              {
                suggestedskills.map(item =>(

                  <Button
                    variant="outlined"
                    onClick={()=>{
                      addSkills(item)
                    }}
                    key={item}
                    className='suggest-btn'
                  >
                    {item}
                  </Button>

                ))
              }

            </div>

            <h5 className='suggest-title mt-4'>
              Added Skills
            </h5>

            <div className='added-skill-box'>

              {
                userInputs.skills.length > 0 ?

                userInputs.skills.map(item => (

                  <span
                    className='skill-badge'
                    key={item}
                  >

                    {item}

                    <button
                      className='remove-btn'
                      onClick={()=>{
                        removeSkill(item)
                      }}
                    >
                      ×
                    </button>

                  </span>

                ))

                :

                <h6 className='text-light'>
                  Nil
                </h6>
              }

            </div>
          </>
        )

      case 5 :

        return (
          <>
            <h2 className='form-title'>
              Professional Summary
            </h2>

            <TextField
              fullWidth
              multiline
              rows={5}
              label="Write About Yourself"
              variant='outlined'
              value={userInputs.summary}
              onChange={(e)=>
                setUserInputs({
                  ...userInputs,
                  summary:e.target.value
                })
              }
              className='custom-input'
            />
          </>
        )

      default :

        return (
          <>
            <h2 className='form-title'>
              Fill Your Details
            </h2>

            <TextField
              fullWidth
              variant="outlined"
              className='custom-input'
            />
          </>
        )
    }
  }

  return (
    <>
      <style>{`

        .step-main-container{
          width:100%;
          padding:25px;
          border-radius:28px;
          background:linear-gradient(180deg,#050816,#0b1124);
          box-shadow:0 10px 30px rgba(0,0,0,0.25);
          border:1px solid rgba(255,255,255,0.06);
        }

        .form-title{
          color:white;
          margin-bottom:25px;
          font-weight:700;
        }

        .custom-input{
          margin-bottom:20px !important;
        }

        .MuiOutlinedInput-root{
          background:rgba(255,255,255,0.05);
          border-radius:14px !important;
          color:white !important;
        }

        .MuiInputLabel-root{
          color:#cbd5e1 !important;
        }

        .MuiOutlinedInput-notchedOutline{
          border-color:rgba(255,255,255,0.12) !important;
        }

        .MuiStepLabel-label{
          color:#d1d5db !important;
          font-size:14px !important;
        }

        .MuiStepIcon-root{
          color:#334155 !important;
        }

        .Mui-active .MuiStepIcon-root{
          color:#00c3ff !important;
        }

        .Mui-completed .MuiStepIcon-root{
          color:#7b61ff !important;
        }

        .skill-box{
          display:flex;
          gap:10px;
          flex-wrap:wrap;
        }

        .skill-input{
          flex:1;
          min-height:48px;
          background:rgba(255,255,255,0.06);
          border:none;
          color:white;
        }

        .skill-input::placeholder{
          color:#cbd5e1;
        }

        .add-btn{
          background:linear-gradient(135deg,#00c3ff,#7b61ff) !important;
          border-radius:12px !important;
          padding:10px 22px !important;
        }

        .suggest-title{
          color:white;
          margin-top:25px;
          margin-bottom:15px;
        }

        .suggestion-box,
        .added-skill-box{
          display:flex;
          flex-wrap:wrap;
          gap:10px;
        }

        .suggest-btn{
          border-radius:30px !important;
          border-color:#00c3ff !important;
          color:#00c3ff !important;
        }

        .suggest-btn:hover{
          background:#00c3ff !important;
          color:white !important;
        }

        .skill-badge{
          background:linear-gradient(135deg,#00c3ff,#7b61ff);
          padding:10px 16px;
          border-radius:30px;
          color:white;
          display:flex;
          align-items:center;
          gap:10px;
        }

        .remove-btn{
          border:none;
          background:none;
          color:white;
          font-size:18px;
        }

        .btn-group-bottom{
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-top:25px;
          flex-wrap:wrap;
          gap:10px;
        }

        .nav-btn{
          background:linear-gradient(135deg,#00c3ff,#7b61ff) !important;
          color:white !important;
          border-radius:12px !important;
          padding:10px 22px !important;
        }

        /* RESPONSIVE */

        @media(max-width:768px){

          .step-main-container{
            padding:20px;
          }

          .MuiStepLabel-label{
            font-size:11px !important;
          }

          .form-title{
            font-size:22px;
          }

          .skill-box{
            flex-direction:column;
          }

          .add-btn{
            width:100%;
          }

          .btn-group-bottom{
            flex-direction:column;
          }

          .nav-btn{
            width:100%;
          }

        }

        @media(max-width:576px){

          .step-main-container{
            padding:15px;
            border-radius:20px;
          }

          .MuiStepLabel-label{
            display:none !important;
          }

          .form-title{
            font-size:20px;
          }

        }

      `}</style>

      <Box className='step-main-container'>

        {/* STEPPER */}

        <Stepper
          activeStep={activeStep}
          alternativeLabel
        >

          {
            steps.map((label, index) => {

              const stepProps = {};
              const labelProps = {};

              if (isStepOptional(index)) {

                labelProps.optional = (
                  <Typography variant="caption">
                    Optional
                  </Typography>
                );
              }

              if (isStepSkipped(index)) {

                stepProps.completed = false;

              }

              return (

                <Step
                  key={label}
                  {...stepProps}
                >

                  <StepLabel {...labelProps}>
                    {label}
                  </StepLabel>

                </Step>

              );
            })
          }

        </Stepper>

        {/* FORM */}

        <Box sx={{ mt: 4 }}>

          {inputStepForm(activeStep)}

        </Box>

        {/* BUTTONS */}

        <div className='btn-group-bottom'>

          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            className='nav-btn'
          >
            Back
          </Button>

          <div className='d-flex gap-2 flex-wrap'>

            {
              isStepOptional(activeStep) && (

                <Button
                  onClick={handleSkip}
                  className='nav-btn'
                >
                  Skip
                </Button>

              )
            }

            {
              activeStep === steps.length - 1 ?

              <Button
                onClick={handleAddResume}
                className='nav-btn'
              >
                Finish
              </Button>

              :

              <Button
                onClick={handleNext}
                className='nav-btn'
              >
                Next
              </Button>
            }

          </div>

        </div>

      </Box>
    </>
  );
}

export default Steps