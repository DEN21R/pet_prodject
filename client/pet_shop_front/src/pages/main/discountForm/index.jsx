import { Box, Typography, Grid } from '@mui/material'
import petFoto from '../../../assets/pet_foto.png'
import FormFirstOrder from '../../../ui/formFirstOrder'

function DiscountForm() {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: 486,
        borderRadius: 2,
        background: 'linear-gradient(270deg, #6B5B95, #2451C6, #0D50FF)',
        backgroundSize: '400% 400%',
        p: 4,
        pb: 0,
        '@keyframes gradient': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      }}
    >
      <Grid container>
        <Grid size={{ xs: 12, md: 12 }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="firstOrderTypography">
              5% off on the first order
            </Typography>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Box
            component="img"
            src={petFoto}
            alt="error404"
            sx={{
              width: '100%',
              height: '360px',
              objectFit: 'contain',
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <FormFirstOrder />
        </Grid>
      </Grid>
    </Box>
  )
}
export default DiscountForm
