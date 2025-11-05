import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';


import { Link } from 'react-router-dom';

function Footer() {
  return (
    <div style={{marginTop:"100px"}}>
            <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:"white",bottom:"0",position:"fixed",justifyContent:"space-evenly",textAlign:"center"}}>
        <Toolbar>
          <div style={{display:"flex",flexDirection:"row",color:"black",justifyContent:"space-evenly"}} className='text-center'>
            <Link style={{textDecoration:"none",fontWeight:"bold",color:"black"}}>CONTACT US |</Link>
            <Link style={{textDecoration:"none",fontWeight:"bold",color:"black"}}>TERMS & CONDITIONS |</Link>
            <Link style={{textDecoration:"none",fontWeight:"bold",color:"black"}}>FAQs |</Link>
            <Link style={{textDecoration:"none",fontWeight:"bold",color:"black"}}>PRIVACY POLICY</Link>
          </div>
          
          </Toolbar>
      </AppBar>
    </Box>
    </div>
  )
}

export default Footer
