import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button } from '@material-ui/core';
import { Alert } from '@material-ui/lab';

interface ProductFormInputs {
  productName: string;
  productDescription: string;
  price: number;
}

const schema = yup.object().shape({
  productName: yup.string().required('Product name is required'),
  productDescription: yup.string().required('Product description is required'),
  price: yup.number().min(0, 'Price must be positive').required('Price is required'),
});

const ProductForm: React.FC = () => {
  const { register, handleSubmit, errors } = useForm<ProductFormInputs>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: ProductFormInputs) => {
    console.log(data);
    // Handle product submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 max-w-lg mx-auto">
      <TextField
        label="Product Name"
        name="productName"
        inputRef={register}
        error={!!errors.productName}
        helperText={errors.productName?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      <TextField
        label="Product Description"
        name="productDescription"
        inputRef={register}
        error={!!errors.productDescription}
        helperText={errors.productDescription?.message}
        fullWidth
        margin="normal"
        variant="outlined"
      />
      <TextField
        label="Price"
        name="price"
        type="number"
        inputRef={register}
        error={!!errors.price}
        helperText={errors.price?.message}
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

export default ProductForm;