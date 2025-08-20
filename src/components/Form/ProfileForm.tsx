import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button } from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../../redux/actions/profileActions';
import { RootState } from '../../redux/reducers';

interface ProfileFormInputs {
  username: string;
  email: string;
  bio: string;
  languagePreference: string;
}

const schema = yup.object().shape({
  username: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  bio: yup.string(),
  languagePreference: yup.string().required('Language preference is required'),
});

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, errors } = useForm<ProfileFormInputs>({
    resolver: yupResolver(schema),
  });
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state: RootState) => state.profile);

  const onSubmit = (data: ProfileFormInputs) => {
    dispatch(updateProfile(data));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 max-w-lg mx-auto">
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
        label="Bio"
        name="bio"
        inputRef={register}
        error={!!errors.bio}
        helperText={errors.bio?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      <TextField
        label="Language Preference"
        name="languagePreference"
        inputRef={register}
        error={!!errors.languagePreference}
        helperText={errors.languagePreference?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      {error && <Alert severity="error">{error}</Alert>}
      <Button type="submit" variant="contained" color="primary" fullWidth disabled={loading}>
        {loading ? 'Updating...' : 'Update Profile'}
      </Button>
    </form>
  );
};

export default ProfileForm;