import React, { useEffect } from 'react'
import { FaEdit } from "react-icons/fa";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Modal from '@mui/material/Modal';
import { getResumeApi, editResumeApi } from '../services/allApi';
import Swal from 'sweetalert2';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '90%',
  maxWidth: 700,
  bgcolor: '#0f172a',
  color: 'white',
  boxShadow: 24,
  p: 3,
  borderRadius: 3,
  maxHeight: '85vh',
  overflowY: 'auto'
}

function Edit({ resumeId, setEditData }) {

  const [open, setOpen] = React.useState(false);

  const [userInputs, setUserInputs] = React.useState({
    personaldata: { fullname: "", jobtitle: "", location: "" },
    contactdata: { email: "", phone: "", github: "", linkedin: "", portfolio: "" },
    educationaldetails: { coursename: "", collegename: "", university: "", passoutyear: "" },
    professionaldata: { jobtype: "", companyname: "", companylocation: "", duration: "" },
    skills: [],
    summary: ""
  })

  const skillInput = React.useRef()

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    handleEdit()
  }, [])

  const handleEdit = async () => {
    try {
      const res = await getResumeApi(resumeId)
      if (res.status === 200) {
        setUserInputs({ ...res.data })
      }
    } catch (err) {
      console.log(err)
    }
  }

  const addSkills = (val) => {
    if (val && !userInputs.skills.includes(val)) {
      setUserInputs({ ...userInputs, skills: [...userInputs.skills, val] })
      skillInput.current.value = ""
    }
  }

  const removeSkill = (skill) => {
    setUserInputs({
      ...userInputs,
      skills: userInputs.skills.filter(i => i !== skill)
    })
  }

  const handleUpdate = async () => {
    try {
      const res = await editResumeApi(resumeId, userInputs)

      if (res.status === 200) {
        setEditData(res.data)
        handleClose()
        Swal.fire("Success", "Resume Updated", "success")
      }

    } catch (err) {
      Swal.fire("Error", "Something went wrong", "error")
    }
  }

  const inputBoxStyle = {
    mb: 2,
    input: { color: 'white' },
    label: { color: '#cbd5e1' }
  }

  return (
    <>
      <button className='btn' onClick={handleOpen}>
        <FaEdit className='text-primary' size={25} />
      </button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>

          <h4 className="text-center mb-3">Edit Resume</h4>

          {/* PERSONAL */}
          <h6>Personal Details</h6>
          <TextField fullWidth sx={inputBoxStyle}
            label="Full Name"
            value={userInputs.personaldata.fullname}
            onChange={(e) => setUserInputs({
              ...userInputs,
              personaldata: { ...userInputs.personaldata, fullname: e.target.value }
            })}
          />

          <TextField fullWidth sx={inputBoxStyle}
            label="Job Title"
            value={userInputs.personaldata.jobtitle}
            onChange={(e) => setUserInputs({
              ...userInputs,
              personaldata: { ...userInputs.personaldata, jobtitle: e.target.value }
            })}
          />

          {/* CONTACT */}
          <h6 className='mt-3'>Contact</h6>

          <TextField fullWidth sx={inputBoxStyle} label="Email"
            value={userInputs.contactdata.email}
            onChange={(e) => setUserInputs({
              ...userInputs,
              contactdata: { ...userInputs.contactdata, email: e.target.value }
            })}
          />

          <TextField fullWidth sx={inputBoxStyle} label="Phone"
            value={userInputs.contactdata.phone}
            onChange={(e) => setUserInputs({
              ...userInputs,
              contactdata: { ...userInputs.contactdata, phone: e.target.value }
            })}
          />

          {/* EDUCATION */}
          <h6 className='mt-3'>Education</h6>

          <TextField fullWidth sx={inputBoxStyle} label="Course"
            value={userInputs.educationaldetails.coursename}
            onChange={(e) => setUserInputs({
              ...userInputs,
              educationaldetails: { ...userInputs.educationaldetails, coursename: e.target.value }
            })}
          />

          {/* EXPERIENCE */}
          <h6 className='mt-3'>Experience</h6>

          <TextField fullWidth sx={inputBoxStyle} label="Job Type"
            value={userInputs.professionaldata.jobtype}
            onChange={(e) => setUserInputs({
              ...userInputs,
              professionaldata: { ...userInputs.professionaldata, jobtype: e.target.value }
            })}
          />

          {/* SKILLS */}
          <h6 className='mt-3'>Skills</h6>

          <div className="d-flex gap-2">
            <input className='form-control' ref={skillInput} />
            <Button variant="contained" onClick={() => addSkills(skillInput.current.value)}>
              Add
            </Button>
          </div>

          <div className="d-flex flex-wrap gap-2 mt-2">
            {userInputs.skills.map((s, i) => (
              <span key={i} className='badge bg-primary p-2'>
                {s}
                <button className='btn-close btn-close-white ms-2'
                  onClick={() => removeSkill(s)} />
              </span>
            ))}
          </div>

          {/* BUTTON */}
          <div className="text-center mt-4">
            <Button variant="contained" color="success" onClick={handleUpdate}>
              Update Resume
            </Button>
          </div>

        </Box>
      </Modal>
    </>
  )
}

export default Edit