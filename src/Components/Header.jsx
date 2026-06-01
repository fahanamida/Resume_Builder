import React from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'

function Header() {

  const aboutUsContent =
    "A Resume Builder helps users create professional resumes easily and quickly. It provides premium templates, guided sections, and modern formatting tools to build impressive ATS-friendly resumes."

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>

        <AppBar
          position="sticky"
          sx={{
            background: 'rgba(5, 8, 22, 0.85)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.35)'
          }}
        >

          <Toolbar sx={{ py: 1 }}>

            {/* LOGO */}

            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="logo"
              sx={{
                mr: 2,
                transition: '0.4s'
              }}
            >
              <img
                src="https://png.pngtree.com/png-clipart/20241028/original/pngtree-magnifying-glass-over-businessmans-resume-clip-art-illustration-png-image_16528742.png"
                alt="icon"
                style={{
                  height: '55px',
                  filter: 'drop-shadow(0px 0px 12px rgba(0,195,255,0.6))'
                }}
              />
            </IconButton>

            {/* TITLE */}

            <Typography
              variant="h5"
              component="div"
              sx={{
                flexGrow: 1,
                fontWeight: '800',
                letterSpacing: '1px',
                background:
                  'linear-gradient(to right,#00c3ff,#7b61ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Resume Builder
            </Typography>

            {/* NAV BUTTONS */}

            <Box
              sx={{
                display: 'flex',
                gap: 2,
                alignItems: 'center'
              }}
            >

              <Tooltip
                title={aboutUsContent}
                arrow
              >
                <Button
                  sx={{
                    color: '#fff',
                    fontWeight: '600',
                    borderRadius: '30px',
                    px: 3,
                    py: 1,
                    transition: '0.4s',
                    '&:hover': {
                      background:
                        'linear-gradient(135deg,#00c3ff,#7b61ff)',
                      boxShadow:
                        '0 0 20px rgba(0,195,255,0.5)'
                    }
                  }}
                >
                  About Us
                </Button>
              </Tooltip>

              

            </Box>

          </Toolbar>
        </AppBar>

      </Box>
    </>
  )
}

export default Header