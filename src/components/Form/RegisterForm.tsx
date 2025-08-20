import React from 'react';
import { useForm } from 'react-hook-form';
import { useHistory } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button } from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../redux/actions/authActions';
import { RootState } from '../../redux/reducers';

interface RegisterFormInputs {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const schema = yup.object().shape({
  username: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match').required('Confirm Password is required'),
});

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, errors } = useForm<RegisterFormInputs>({
    resolver: yupResolver(schema),
  });
  const dispatch = useDispatch();
  const history = useHistory();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  const onSubmit = (data: RegisterFormInputs) => {
    dispatch(registerUser(data, history));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 max-w-md mx-auto">
      <TextField
        label="Username"
        name="username"
        inputRef={register}
        error={!!errors.username}
        helperText={errors.username?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      <TextField
        label="Email"
        name="email"
        inputRef={register}
        error={!!errors.email}
        helperText={errors.email?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        inputRef={register}
        error={!!errors.password}
        helperText={errors.password?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      <TextField
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        inputRef={register}
        error={!!errors.confirmPassword}
        helperText={errors.confirmPassword?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      {error && <Alert severity="error">{error}</Alert>}
      <Button type="submit" variant="contained" color="primary" fullWidth disabled={loading}>
        {loading ? 'Registering...' : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;