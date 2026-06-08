import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Badge,
  Button,
  Avatar,
  Tooltip,
} from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import { selectCartCount } from '../features/cart/cartSlice';
import { logout, selectAuth, selectIsAuthenticated } from '../features/auth/authSlice';

export default function Navbar() {
  const cartCount = useSelector(selectCartCount);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const { user } = useSelector(selectAuth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <AppBar position="sticky" color="inherit" elevation={0}>
      <Toolbar sx={{ gap: 2 }}>
        <Typography
          variant="h5"
          component={RouterLink}
          to="/"
          sx={{
            flexGrow: 1,
            color: 'inherit',
            textDecoration: 'none',
            letterSpacing: '-0.02em',
          }}
        >
          Lumo<Box component="span" sx={{ color: 'secondary.main' }}>.</Box>
        </Typography>

        {/* Step 5: live cart count reflected in the navigation bar */}
        <Tooltip title="Checkout">
          <IconButton
            component={RouterLink}
            to="/checkout"
            aria-label={`Cart with ${cartCount} items`}
            size="large"
          >
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        {isAuthenticated ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar
              src={user?.image}
              alt={user?.firstName}
              sx={{ width: 34, height: 34 }}
            />
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" fontWeight={600} lineHeight={1.1}>
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                @{user?.username}
              </Typography>
            </Box>
            <Tooltip title="Log out">
              <IconButton onClick={handleLogout} aria-label="Log out">
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        ) : (
          <Button variant="contained" component={RouterLink} to="/login">
            Sign in
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
