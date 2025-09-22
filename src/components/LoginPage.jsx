import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, TextField, Typography, Container, Box, Link } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../App';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = data => {
    if (login(data.username, data.password)) {
      navigate('/');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <Container maxWidth="xs" className="premium-card">
      <Typography variant="h4" className="premium-heading" gutterBottom>
        Log In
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
          {...register('password', { required: 'Password is required' })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        <Button className="premium-btn-accent" fullWidth type="submit">
          Log In
        </Button>
        <Box mt={2} textAlign="center">
          <Link component={RouterLink} to="/signup" underline="hover" sx={{ color: '#604020', cursor: 'pointer' }}>
            Don't have an account? Sign Up
          </Link>
        </Box>
      </Box>
    </Container>
  );
};
export default LoginPage;
