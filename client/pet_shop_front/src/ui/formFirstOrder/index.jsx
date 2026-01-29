import { Box, Button, TextField, styled } from '@mui/material'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { saleOrder } from '../../redux/slices/orderSlice'

const FormField = styled(TextField)(() => ({
  '& input::placeholder': {
    color: '#FFFFFF',
    opacity: 1,
  },
  '& .MuiOutlinedInput-root': {
    borderRadius: 8,

    '& fieldset': {
      border: '1px solid #FFFFFF',
    },

    '&:hover fieldset': {
      borderColor: '#FFFFFF',
    },

    '&.Mui-focused fieldset': {
      borderColor: '#FFFFFF',
    },
  },
}))

function FormFirstOrder({ onOrderSuccess }) {
  const order = useSelector((state) => state.order)
  const cartItems = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const onSubmit = (data) => {
    const orderSaleData = {
      name: data.name,
      phone: data.number,
      email: data.email,
      items: cartItems,
    }

    dispatch(saleOrder(orderSaleData))
      .unwrap()
      .then(() => {
        reset()
        if (onOrderSuccess) {
          onOrderSuccess()
        }
      })
      .catch((error) => {
        console.error(error)
        alert('Error sending order')
      })
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        p: 3,
        mt: 2,
        gap: 4,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <FormField
          placeholder="Name"
          fullWidth
          variant="outlined"
          error={!!errors.name}
          helperText={errors.name?.message}
          {...register('name', { required: 'Fields must be filled in' })}
        />

        <FormField
          placeholder="Phone number"
          variant="outlined"
          fullWidth
          error={!!errors.number}
          helperText={errors.number?.message}
          {...register('number', { required: 'Fields must be filled in' })}
        />

        <FormField
          placeholder="Email"
          fullWidth
          variant="outlined"
          error={!!errors.email}
          helperText={errors.email?.message}
          {...register('email', {
            required: 'Fields must be filled in',
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: `Email must contain "@"`,
            },
          })}
        />
      </Box>

      <Button
        type="submit"
        variant="contained"
        disabled={order.status === 'loading'}
        sx={{
          backgroundColor: '#FFFFFF',
          minHeight: '58px',
          color: 'black',
          fontSize: '1.25rem',
          fontWeight: 600,
          letterSpacing: '130%',
        }}
      >
        Get a discount
      </Button>
    </Box>
  )
}
export default FormFirstOrder
