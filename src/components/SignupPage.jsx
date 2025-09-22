import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, TextField, Typography, Container, Box, Link } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../App';

const SignupPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, watch } = useForm();

  const onSubmit = data => {
    if (signup(data.username, data.password)) {
      navigate('/');
    } else {
      alert("Error signing up");
    }
  };

  return (
    <Container maxWidth="xs" className="premium-card">
      <Typography variant="h4" className="premium-heading" gutterBottom>
        Sign Up
      </Typography>
      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField
          className="premium-input"
          label="Username"
          fullWidth
          margin="normal"
          {...register('username', { required: 'Username is required' })}
          error={!!errors.username}
          helperText={errors.username?.message}
        />
        <TextField
          className="premium-input"
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min length 6' } })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        <TextField
          className="premium-input"
          label="Confirm Password"
          type="password"
          fullWidth
          margin="normal"
          {...register('confirmPassword', {
            required: 'Confirm your password',
            validate: value => value === watch('password') || 'Passwords do not match'
          })}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />
        <Button className="premium-btn-accent" fullWidth type="submit">
          Sign Up
        </Button>
        <Box mt={2} textAlign="center">
          <Link component={RouterLink} to="/login" underline="hover" sx={{ color: '#604020', cursor: 'pointer' }}>
            Already have an account? Log In
          </Link>
        </Box>
      </Box>
    </Container>
  );
};
export default SignupPage;
