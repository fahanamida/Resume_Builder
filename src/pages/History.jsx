import React, { useState, useEffect } from 'react'

import Box from '@mui/material/Box'

import { FaBackward } from "react-icons/fa"
import { Link } from 'react-router-dom'
import { MdDeleteSweep } from "react-icons/md"
import { FaClockRotateLeft } from "react-icons/fa6"

import {
  fetchHistoryApi,
  deleteHistoryApi
} from '../services/allApi'

function History() {

  const [historyData, SetHistoryData] = useState([])
  const [deleteStatus, setDeleteStatus] = useState(null)

  // FETCH DATA

  useEffect(() => {
    getData()
  }, [deleteStatus])

  const getData = async () => {

    try {

      const res = await fetchHistoryApi()

      console.log(res)

      SetHistoryData(res.data)

    }

    catch (err) {

      console.log(err)

    }
  }

  // DELETE

  const handleDelete = async (id) => {

    try {

      const res = await deleteHistoryApi(id)

      console.log(res)

      setDeleteStatus(res)

    }

    catch (err) {

      console.log(err)

    }

  }

  return (
    <>

      <style>{`

        .history-page{
          min-height:100vh;
          background:linear-gradient(180deg,#050816,#0b1124);
          overflow:hidden;
          position:relative;
          padding:30px 15px;
        }

        .glow-one{
          position:absolute;
          width:300px;
          height:300px;
          background:#00c3ff22;
          border-radius:50%;
          filter:blur(100px);
          top:-80px;
          left:-60px;
        }

        .glow-two{
          position:absolute;
          width:250px;
          height:250px;
          background:#7b61ff22;
          border-radius:50%;
          filter:blur(100px);
          bottom:-70px;
          right:-50px;
        }

        .history-title{
          font-size:3rem;
          font-weight:800;
          background:linear-gradient(to right,#00c3ff,#7b61ff);
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
          margin-bottom:10px;
        }

        .history-subtitle{
          color:#cbd5e1;
          font-size:15px;
        }

        .back-btn{
          width:50px;
          height:50px;
          border-radius:15px;
          background:rgba(255,255,255,0.08);
          border:1px solid rgba(255,255,255,0.08);
          display:flex;
          justify-content:center;
          align-items:center;
          color:white;
          text-decoration:none;
          transition:0.4s;
        }

        .back-btn:hover{
          background:linear-gradient(135deg,#00c3ff,#7b61ff);
          transform:translateY(-4px);
          box-shadow:0 8px 25px rgba(0,195,255,0.35);
          color:white;
        }

        .history-card{
          background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.08);
          border-radius:28px;
          backdrop-filter:blur(12px);
          padding:20px;
          box-shadow:0 10px 30px rgba(0,0,0,0.25);
          transition:0.4s;
          height:100%;
        }

        .history-card:hover{
          transform:translateY(-6px);
          box-shadow:0 12px 35px rgba(0,195,255,0.18);
        }

        .history-time{
          color:#cbd5e1;
          font-size:14px;
          line-height:1.7;
        }

        .delete-btn{
          width:45px;
          height:45px;
          border:none;
          border-radius:14px;
          background:rgba(255,255,255,0.08);
          color:#ff4d6d;
          display:flex;
          justify-content:center;
          align-items:center;
          transition:0.4s;
        }

        .delete-btn:hover{
          background:#ff4d6d;
          color:white;
          transform:scale(1.05);
        }

        .resume-image{
          width:100%;
          border-radius:18px;
          margin-top:15px;
          border:1px solid rgba(255,255,255,0.08);
        }

        .empty-history{
          color:#ff4d6d;
          text-align:center;
          margin-top:100px;
          font-weight:700;
        }

        /* RESPONSIVE */

        @media(max-width:768px){

          .history-title{
            font-size:2rem;
          }

          .history-subtitle{
            font-size:14px;
          }

          .history-card{
            padding:15px;
            border-radius:22px;
          }

          .back-btn{
            width:45px;
            height:45px;
          }

        }

        @media(max-width:576px){

          .history-page{
            padding:20px 10px;
          }

          .history-title{
            font-size:1.7rem;
          }

          .history-subtitle{
            font-size:13px;
          }

        }

      `}</style>

      <div className='container-fluid history-page'>

        {/* GLOW EFFECTS */}

        <div className='glow-one'></div>
        <div className='glow-two'></div>

        <div className='container position-relative'>

          {/* HEADER */}

          <div
            className='d-flex flex-column flex-md-row
            justify-content-between align-items-center
            mb-5 gap-3'
          >

            <div className='text-center text-md-start'>

              <h1 className='history-title'>
                Resume History
              </h1>

              <p className='history-subtitle'>
                View and manage your downloaded resumes
              </p>

            </div>

            {/* BACK BUTTON */}

            <Link
              className='back-btn'
              to={'/instruction'}
            >
              <FaBackward style={{ fontSize: '20px' }} />
            </Link>

          </div>

          {/* HISTORY LIST */}

          {
            historyData.length > 0 ?

              <div className='row g-4'>

                {
                  historyData.map((item, index) => (

                    <div
                      key={index}
                      className='col-12 col-sm-6 col-lg-4'
                    >

                      <Box
                        component="section"
                        className='history-card'
                      >

                        {/* TOP */}

                        <div
                          className='d-flex
                          justify-content-between
                          align-items-center gap-2'
                        >

                          <div>

                            <h6
                              className='history-time mb-0'
                            >

                              <FaClockRotateLeft
                                className='me-2'
                              />

                              Reviewed At

                            </h6>

                            <small
                              style={{
                                color: '#9ca3af'
                              }}
                            >
                              {item?.timestamp}
                            </small>

                          </div>

                          {/* DELETE */}

                          <button
                            className='delete-btn'
                            onClick={() =>
                              handleDelete(item.id)
                            }
                          >

                            <MdDeleteSweep
                              style={{
                                fontSize: '24px'
                              }}
                            />

                          </button>

                        </div>

                        {/* IMAGE */}

                        <div>

                          <img
                            src={item?.imgUrl}
                            alt='resume-preview'
                            className='resume-image'
                          />

                        </div>

                      </Box>

                    </div>

                  ))
                }

              </div>

              :

              <div className='empty-history'>

                <h2>No Resume History Found</h2>

              </div>
          }

        </div>

      </div>

    </>
  )
}

export default History