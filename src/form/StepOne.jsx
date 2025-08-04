import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Typography,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';

const StepOne = ({ formData, setFormData }) => {
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/registration/documents');
  };

  const inputProps = {
    size: 'small',
    fullWidth: true,
    onChange: handleChange
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 2 }}>
      <Typography variant="h6" color="primary" mb={2}>नोंदणी - टप्पा 1</Typography>
      <Grid container spacing={1}>
        {/* Entity & Applicant Info */}
        <Grid item xs={12} sm={6}><TextField label="संस्थेचे नाव" name="entityName" value={formData.entityName || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="घटनात्मक प्रकार" name="constitutionType" value={formData.constitutionType || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="अर्जदाराचे नाव" name="firstName" value={formData.firstName || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="मधले नाव" name="middleName" value={formData.middleName || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="आडनाव" name="lastName" value={formData.lastName || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="जन्मतारीख" type="date" name="dob" InputLabelProps={{ shrink: true }} value={formData.dob || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="पद" name="designation" value={formData.designation || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="PAN क्रमांक" name="pan" value={formData.pan || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="आधार क्रमांक" name="aadhaar" value={formData.aadhaar || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="संस्थेचा PAN क्रमांक" name="entityPan" value={formData.entityPan || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="मोबाईल क्रमांक" name="mobile" value={formData.mobile || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="ईमेल" name="email" value={formData.email || ''} {...inputProps} /></Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth size="small">
            <InputLabel>क्रियाकलापाचा प्रकार</InputLabel>
            <Select name="activity" value={formData.activity || ''} label="क्रियाकलापाचा प्रकार" onChange={handleChange}>
              <MenuItem value="">निवडा</MenuItem>
              <MenuItem value="manufacturing">उत्पादन</MenuItem>
              <MenuItem value="service">सेवा</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        {/* Address */}
        <Grid item xs={12} sm={4}><TextField label="प्लॉट क्रमांक" name="plotNo" value={formData.plotNo || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="पत्ता 1" name="address1" value={formData.address1 || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="पत्ता 2" name="address2" value={formData.address2 || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="जिल्हा" name="district" value={formData.district || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="तालुका" name="taluka" value={formData.taluka || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="गाव" name="village" value={formData.village || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="पिनकोड" name="pincode" value={formData.pincode || ''} {...inputProps} /></Grid>

        {/* Company Contact */}
        <Grid item xs={12} sm={4}><TextField label="कंट्री कोड" name="countryCode" value={formData.countryCode || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="STD कोड" name="stdCode" value={formData.stdCode || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="लँडलाईन क्रमांक" name="landline" value={formData.landline || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="GSTIN" name="gstin" value={formData.gstin || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={6}><TextField label="CIN" name="cin" value={formData.cin || ''} {...inputProps} /></Grid>

        {/* Head Office */}
        <Grid item xs={12} sm={4}><TextField label="मुख्यालय प्लॉट क्रमांक" name="hqPlot" value={formData.hqPlot || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="मुख्यालय पत्ता 1" name="hqAddress1" value={formData.hqAddress1 || ''} {...inputProps} /></Grid>
        <Grid item xs={12} sm={4}><TextField label="मुख्यालय पत्ता 2" name="hqAddress2" value={formData.hqAddress2 || ''} {...inputProps} /></Grid>
      </Grid>

      <Box mt={2} textAlign="right">
        <Button type="submit" variant="contained" color="primary">पुढे जा</Button>
      </Box>
    </Box>
  );
};

export default StepOne;
