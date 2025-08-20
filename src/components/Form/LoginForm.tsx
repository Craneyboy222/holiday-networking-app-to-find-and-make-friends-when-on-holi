import React from 'react';
import { useForm } from 'react-hook-form';
import { useHistory } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button } from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../../redux/actions/authActions';
import { RootState } from '../../redux/reducers';

interface LoginFormInputs {
  email: string;
  password: string;
}

const schema = yup.object().shape({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const LoginForm: React.FC = () => {
  const { register, handleSubmit, errors } = useForm<LoginFormInputs>({
    resolver: yupResolver(schema),
  });
  const dispatch = useDispatch();
  const history = useHistory();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  const onSubmit = (data: LoginFormInputs) => {
    dispatch(loginUser(data, history));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 max-w-md mx-auto">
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
      {error && <Alert severity="error">{error}</Alert>}
      <Button type="submit" variant="contained" color="primary" fullWidth disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  );
};

export default LoginForm;