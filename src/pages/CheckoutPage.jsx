import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  Divider,
  Avatar,
  Stack,
  Snackbar,
  Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import {
  selectCartItems,
  selectCartTotal,
  selectCartCount,
  incrementQty,
  decrementQty,
  removeFromCart,
  clearCart,
} from '../features/cart/cartSlice';

const SHIPPING_FLAT = 4.99;

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shipping = items.length ? SHIPPING_FLAT : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    dispatch(clearCart());
  };

  if (items.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <ShoppingBagOutlinedIcon sx={{ fontSize: 64, color: 'text.secondary' }} />
        <Typography variant="h4" sx={{ mt: 2 }}>
          Your cart is empty
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Looks like you haven&apos;t added anything yet.
        </Typography>
        <Button variant="contained" component={RouterLink} to="/" size="large">
          Continue shopping
        </Button>
        <Snackbar
          open={orderPlaced}
          autoHideDuration={4000}
          onClose={() => setOrderPlaced(false)}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert severity="success" variant="filled">
            Order placed successfully! Thank you for shopping with Lumo.
          </Alert>
        </Snackbar>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom>
        Checkout
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {count} item{count !== 1 ? 's' : ''} in your cart
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: '1fr 340px' },
          alignItems: 'start',
        }}
      >
        {/* Cart line items */}
        <Stack spacing={2}>
          {items.map((item) => (
            <Paper
              key={item.id}
              elevation={0}
              sx={{
                p: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                border: '1px solid #ece6dc',
              }}
            >
              <Avatar
                src={item.thumbnail}
                alt={item.title}
                variant="rounded"
                sx={{ width: 64, height: 64, bgcolor: '#f4efe7' }}
              />
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography fontWeight={600} noWrap>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ${item.price.toFixed(2)} each
                </Typography>
              </Box>

              {/* Quantity controls */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid #ece6dc',
                  borderRadius: 2,
                }}
              >
                <IconButton
                  size="small"
                  onClick={() => dispatch(decrementQty(item.id))}
                  aria-label="decrease quantity"
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography sx={{ minWidth: 28, textAlign: 'center' }}>
                  {item.quantity}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => dispatch(incrementQty(item.id))}
                  aria-label="increase quantity"
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>

              <Typography fontWeight={700} sx={{ minWidth: 80, textAlign: 'right' }}>
                ${(item.price * item.quantity).toFixed(2)}
              </Typography>

              <IconButton
                onClick={() => dispatch(removeFromCart(item.id))}
                aria-label="remove item"
                color="error"
              >
                <DeleteOutlineIcon />
              </IconButton>
            </Paper>
          ))}

          <Box>
            <Button
              startIcon={<DeleteOutlineIcon />}
              color="inherit"
              onClick={() => dispatch(clearCart())}
            >
              Clear cart
            </Button>
          </Box>
        </Stack>

        {/* Order summary */}
        <Paper
          elevation={0}
          sx={{ p: 3, border: '1px solid #ece6dc', position: 'sticky', top: 88 }}
        >
          <Typography variant="h6" gutterBottom>
            Order summary
          </Typography>
          <Stack spacing={1.2} sx={{ my: 2 }}>
            <Row label={`Subtotal (${count} items)`} value={`$${subtotal.toFixed(2)}`} />
            <Row label="Shipping" value={`$${shipping.toFixed(2)}`} />
          </Stack>
          <Divider />
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              my: 2,
            }}
          >
            <Typography variant="h6">Total</Typography>
            <Typography variant="h6" color="secondary.main">
              ${total.toFixed(2)}
            </Typography>
          </Box>
          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={handlePlaceOrder}
            sx={{ py: 1.2 }}
          >
            Place order
          </Button>
          <Button
            fullWidth
            component={RouterLink}
            to="/"
            sx={{ mt: 1 }}
            color="inherit"
          >
            Continue shopping
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}

function Row({ label, value }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Typography color="text.secondary">{label}</Typography>
      <Typography fontWeight={600}>{value}</Typography>
    </Box>
  );
}
