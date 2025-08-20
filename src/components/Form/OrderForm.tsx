import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button } from '@material-ui/core';
import { Alert } from '@material-ui/lab';

interface OrderFormInputs {
  customerName: string;
  address: string;
  quantity: number;
}

const schema = yup.object().shape({
  customerName: yup.string().required('Customer name is required'),
  address: yup.string().required('Address is required'),
  quantity: yup.number().min(1, 'Quantity must be at least 1').required('Quantity is required'),
});

const OrderForm: React.FC = () => {
  const { register, handleSubmit, errors } = useForm<OrderFormInputs>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: OrderFormInputs) => {
    console.log(data);
    // Handle order submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 max-w-lg mx-auto">
      <TextField
        label="Customer Name"
        name="customerName"
        inputRef={register}
        error={!!errors.customerName}
        helperText={errors.customerName?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      <TextField
        label="Address"
        name="address"
        inputRef={register}
        error={!!errors.address}
        helperText={errors.address?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      <TextField
        label="Quantity"
        name="quantity"
        type="number"
        inputRef={register}
        error={!!errors.quantity}
        helperText={errors.quantity?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      <Button type="submit" variant="contained" color="primary" fullWidth>
        Submit
      </Button>
    </form>
  );
};

export default OrderForm;