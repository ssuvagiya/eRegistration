// import React from 'react';
// import { toast, Toaster } from 'react-hot-toast';
// import { useNavigate } from 'react-router-dom';
// import { Button, Row, Col } from 'reactstrap';
// import jsPDF from 'jspdf';
// import 'jspdf-autotable';

// const StepThree = ({ formData }) => {
//   const navigate = useNavigate();

//   const handleSubmit = () => {
//     toast.success('फॉर्म यशस्वीरित्या सबमिट झाला!', {
//       style: {
//         background: 'linear-gradient(to right, #16a34a, #15803d)',
//         color: '#fff',
//         fontWeight: 'bold'
//       }
//     });
//     setTimeout(() => navigate('/'), 2000);
//   };

//   const handleDownloadPDF = () => {
//     const doc = new jsPDF();
//     doc.text('नोंदणी तपशील (Preview)', 14, 15);
//     const entries = Object.entries(formData).map(([key, value]) => [
//       key.replace(/([A-Z])/g, ' $1'),
//       typeof value === 'object' && value?.name ? value.name : String(value)
//     ]);
//     doc.autoTable({ head: [['फील्ड', 'मूल्य']], body: entries });
//     doc.save('registration_preview.pdf');
//   };

//   return (
//     <div className="max-w-5xl mx-auto bg-white p-10 rounded-2xl shadow-2xl border border-green-300">
//       <Toaster />
//       <h2 className="text-3xl font-extrabold mb-6 text-green-700 border-b pb-3">नोंदणी - टप्पा 3: पुनरावलोकन आणि सबमिट</h2>

//       <div className="bg-green-50 p-6 rounded-xl border border-green-300 mb-6 text-sm text-gray-700 shadow-inner">
//         <h3 className="font-semibold mb-4">तपशीलांची पूर्वदृष्य:</h3>
//         <Row>
//           {Object.entries(formData).map(([key, value], index) => (
//             <Col md={6} key={index} className="mb-3">
//               <div className="p-2 bg-white border border-gray-200 rounded">
//                 <strong>{key.replace(/([A-Z])/g, ' $1')}: </strong>
//                 {typeof value === 'object' && value?.name ? value.name : String(value)}
//               </div>
//             </Col>
//           ))}
//         </Row>
//       </div>

//       <div className="flex flex-col md:flex-row justify-end gap-4">
//         <Button color="secondary" onClick={handleDownloadPDF}>PDF डाउनलोड करा</Button>
//         <Button color="success" onClick={handleSubmit}>अंतिम सबमिट करा</Button>
//       </div>
//     </div>
//   );
// };

// export default StepThree;

import React from 'react';
import { toast, Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Button, Grid, Box, Typography, Paper } from '@mui/material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const StepThree = ({ formData }) => {
  const navigate = useNavigate();

  const handleSubmit = () => {
    toast.success('फॉर्म यशस्वीरित्या सबमिट झाला!', {
      style: {
        background: 'linear-gradient(to right, #16a34a, #15803d)',
        color: '#fff',
        fontWeight: 'bold'
      }
    });
    setTimeout(() => navigate('/'), 2000);
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.text('नोंदणी तपशील (Preview)', 14, 15);
    const entries = Object.entries(formData).map(([key, value]) => [
      key.replace(/([A-Z])/g, ' $1'),
      typeof value === 'object' && value?.name ? value.name : String(value)
    ]);
    doc.autoTable({ head: [['फील्ड', 'मूल्य']], body: entries });
    doc.save('registration_preview.pdf');
  };

  return (
    <Box sx={{ maxWidth: '1000px', margin: 'auto', bgcolor: 'white', p: 4, borderRadius: 4, boxShadow: 3, border: '1px solid #86efac' }}>
      <Toaster />
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3} color="green" borderBottom={1} pb={2}>
        नोंदणी - टप्पा 3: पुनरावलोकन आणि सबमिट
      </Typography>

      <Paper elevation={1} sx={{ p: 3, backgroundColor: '#f0fdf4', border: '1px solid #86efac', borderRadius: 2, mb: 4 }}>
        <Typography variant="subtitle1" fontWeight="bold" mb={2}>तपशीलांची पूर्वदृष्य:</Typography>
        <Grid container spacing={2}>
          {Object.entries(formData).map(([key, value], index) => (
            <Grid item xs={12} md={6} key={index}>
              <Box sx={{ p: 2, bgcolor: 'white', border: '1px solid #e5e7eb', borderRadius: 1 }}>
                <Typography variant="body2">
                  <strong>{key.replace(/([A-Z])/g, ' $1')}: </strong>
                  {typeof value === 'object' && value?.name ? value.name : String(value)}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, justifyContent: 'flex-end' }}>
        <Button variant="outlined" color="secondary" onClick={handleDownloadPDF}>
          PDF डाउनलोड करा
        </Button>
        <Button variant="contained" color="success" onClick={handleSubmit}>
          अंतिम सबमिट करा
        </Button>
      </Box>
    </Box>
  );
};

export default StepThree;
