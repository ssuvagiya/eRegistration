// StepTwo.jsx (Marathi document uploads with preview using Material UI and modal preview)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Typography,
  FormControl,
  FormHelperText,
  Modal
} from '@mui/material';

const StepTwo = ({ formData, setFormData }) => {
  const navigate = useNavigate();
  const [previewFile, setPreviewFile] = useState(null);

  const handleChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/registration/review');
  };

  const fileName = (field) => formData[field]?.name || 'फाईल निवडलेली नाही';

  const renderField = (label, name) => (
    <FormControl fullWidth sx={{ mb: 2, border: '1px solid #ccc', p: 2, borderRadius: 1 }}>
      <Typography fontWeight="bold" sx={{ mb: 1 }}>{label}</Typography>
      <Box display="flex" flexDirection="column">
        <input
          type="file"
          name={name}
          onChange={handleChange}
          style={{ marginBottom: '8px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <FormHelperText>{fileName(name)}</FormHelperText>
        {formData[name] && (
          <Button
            variant="outlined"
            size="small"
            onClick={() => setPreviewFile(URL.createObjectURL(formData[name]))}
            sx={{ mt: 1, alignSelf: 'flex-start' }}
          >
            View File
          </Button>
        )}
      </Box>
    </FormControl>
  );

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight="bold" color="primary" mb={4}>
        नोंदणी - टप्पा 2: आवश्यक दस्तऐवज
      </Typography>

      {renderField('अर्जदाराचा ID पुरावा', 'idProof')}
      {renderField('TIN प्रमाणपत्र', 'tinCertificate')}
      {renderField('उद्योग आधार', 'udyogAadhar')}
      {renderField('कंपनीचे नोंदणी प्रमाणपत्र', 'registrationCertificate')}
      {renderField('जमिनीचा दस्तऐवज (Allotment/Transfer)', 'landDocument')}
      {renderField('जमिनीचा ताबा पुरावा / Module / Private Record', 'possessionProof')}
      {renderField('50 कोटींची गुंतवणूक पुरावा / FDI', 'investmentProof')}
      {renderField('सविस्तर प्रकल्प अहवाल (DPR)', 'dpr')}
      {renderField('उत्पादन आणि प्रक्रिया तपशील', 'productProcess')}

      <Box textAlign="right" mt={4}>
        <Button variant="contained" color="primary" type="submit">
          पुढे जा
        </Button>
      </Box>

      <Modal open={!!previewFile} onClose={() => setPreviewFile(null)}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 2,
            maxHeight: '90vh',
            overflow: 'auto'
          }}
        >
          <img src={previewFile} alt="Preview" style={{ maxWidth: '100%', maxHeight: '80vh' }} />
        </Box>
      </Modal>
    </Box>
  );
};

export default StepTwo;
