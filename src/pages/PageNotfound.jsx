import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowLeft } from "react-icons/fa"
import { TbError404 } from "react-icons/tb"

function PageNotfound() {

  return (
    <>
      <style>{`

        .notfound-page{
          min-height:100vh;
          background:linear-gradient(180deg,#050816,#0b1124);
          overflow:hidden;
          position:relative;
          display:flex;
          justify-content:center;
          align-items:center;
          padding:20px;
        }

        .glow-one{
          position:absolute;
          width:320px;
          height:320px;
          background:#00c3ff22;
          border-radius:50%;
          filter:blur(100px);
          top:-80px;
          left:-60px;
        }

        .glow-two{
          position:absolute;
          width:280px;
          height:280px;
          background:#7b61ff22;
          border-radius:50%;
          filter:blur(100px);
          bottom:-70px;
          right:-50px;
        }

        .notfound-card{
          width:100%;
          max-width:650px;
          background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.08);
          backdrop-filter:blur(12px);
          border-radius:35px;
          padding:50px 35px;
          text-align:center;
          position:relative;
          z-index:2;
          box-shadow:0 10px 35px rgba(0,0,0,0.25);
        }

        .error-icon{
          font-size:120px;
          margin-bottom:10px;
          background:linear-gradient(to right,#00c3ff,#7b61ff);
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .error-title{
          font-size:4rem;
          font-weight:800;
          background:linear-gradient(to right,#00c3ff,#7b61ff);
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
          margin-bottom:10px;
        }

        .error-subtitle{
          color:white;
          font-size:2rem;
          font-weight:700;
          margin-bottom:15px;
        }

        .error-text{
          color:#cbd5e1;
          font-size:16px;
          line-height:1.8;
          max-width:500px;
          margin:auto;
        }

        .home-btn{
          margin-top:35px;
          border:none;
          padding:14px 30px;
          border-radius:50px;
          background:linear-gradient(135deg,#00c3ff,#7b61ff);
          color:white;
          font-weight:700;
          font-size:16px;
          text-decoration:none;
          display:inline-flex;
          align-items:center;
          gap:10px;
          transition:0.4s;
          box-shadow:0 10px 25px rgba(0,195,255,0.35);
        }

        .home-btn:hover{
          transform:translateY(-5px);
          color:white;
          box-shadow:0 12px 30px rgba(0,195,255,0.45);
        }

        /* RESPONSIVE */

        @media(max-width:768px){

          .notfound-card{
            padding:40px 25px;
            border-radius:28px;
          }

          .error-icon{
            font-size:90px;
          }

          .error-title{
            font-size:3rem;
          }

          .error-subtitle{
            font-size:1.5rem;
          }

          .error-text{
            font-size:14px;
          }

          .home-btn{
            padding:12px 25px;
            font-size:15px;
          }

        }

        @media(max-width:576px){

          .notfound-card{
            padding:30px 20px;
            border-radius:24px;
          }

          .error-icon{
            font-size:75px;
          }

          .error-title{
            font-size:2.4rem;
          }

          .error-subtitle{
            font-size:1.3rem;
          }

          .error-text{
            font-size:13px;
          }

          .home-btn{
            width:100%;
            justify-content:center;
          }

        }

      `}</style>

      <div className='notfound-page'>

        {/* GLOW EFFECTS */}

        <div className='glow-one'></div>
        <div className='glow-two'></div>

        {/* CARD */}

        <div className='notfound-card'>

          <TbError404 className='error-icon' />

          {/* <h1 className='error-title'>
            404
          </h1> */}

          <h2 className='error-subtitle'>
            Page Not Found
          </h2>

          <p className='error-text'>
            The page you are looking for might have been
            removed, renamed, or is temporarily unavailable.
          </p>

          {/* BUTTON */}

          <Link to={'/'} className='home-btn'>

            <FaArrowLeft />

            Back To Home

          </Link>

        </div>

      </div>
    </>
  )
}

export default PageNotfound