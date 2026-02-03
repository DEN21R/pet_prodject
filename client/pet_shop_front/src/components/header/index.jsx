import { AppBar, Toolbar, Box, MenuItem, Menu } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { NavLink, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import logo from '../../assets/logo.png'
import cart from '../../assets/cart.svg'
import styles from './styles.module.css'
import { styled } from '@mui/material/styles'
import IconButton from '@mui/material/IconButton'
import Badge, { badgeClasses } from '@mui/material/Badge'
import { useState } from 'react'

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -8px;
    right: 38px;
    background-color: #0d50ff;
    color: #ffff;
  }
`

const menuNav = [
  {
    path: '/',
    title: 'Main Page',
  },
  {
    path: '/categories',
    title: 'Categories',
  },
  {
    path: '/products',
    title: 'All products',
  },
  {
    path: '/sale',
    title: 'All sales',
  },
]

function Header() {
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleCloseMenu = () => {
    setAnchorEl(null)
  }
  const navigate = useNavigate()
  const cartTotal = useSelector((state) => state.cart.totalQuantity)

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        borderBottom: '1px solid #DDDDDD',
        backgroundColor: '#fff',
        px: { xs: 2, sm: 3, md: 5 },
        py: 3.75,
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Box
          component="img"
          src={logo}
          alt="Company logo"
          sx={{ cursor: 'pointer' }}
          onClick={() => navigate('/')}
        />

        <Box
          sx={{
            alignItems: 'center',
            gap: 4,
            display: { xs: 'none', md: 'flex' },
          }}
        >
          {menuNav.map((el, index) => (
            <NavLink
              key={index}
              to={el.path}
              className={styles.navLink}
              style={({ isActive }) => ({
                color: isActive ? '#5c5c5c' : '#282828',
              })}
            >
              {el.title}
            </NavLink>
          ))}
        </Box>
        <IconButton
          onClick={handleOpenMenu}
          sx={{ display: { xs: 'flex', md: 'none' } }}
        >
          <MenuIcon sx={{ fontSize: '4rem' }} />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleCloseMenu}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          {menuNav.map((el, index) => (
            <MenuItem key={index} onClick={handleCloseMenu}>
              <NavLink
                to={el.path}
                className={styles.navLink}
                style={({ isActive }) => ({
                  color: isActive ? '#5c5c5c' : '#282828',
                })}
              >
                {el.title}
              </NavLink>
            </MenuItem>
          ))}
        </Menu>
        <IconButton>
          <Box
            component="img"
            src={cart}
            alt="cart"
            sx={{ cursor: 'pointer' }}
            onClick={() => navigate('/cart')}
          />
          <CartBadge
            badgeContent={cartTotal}
            color="primary"
            overlap="circular"
          />
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}
export default Header
