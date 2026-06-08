import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Alert,
  Skeleton,
} from '@mui/material';
import ProductCard from '../components/ProductCard';
import {
  fetchProducts,
  fetchCategories,
  setPage,
  setCategory,
  selectProducts,
  selectPageCount,
  PAGE_SIZE,
} from '../features/products/productsSlice';

export default function HomePage() {
  const dispatch = useDispatch();
  const { items, categories, category, page, status, error, total } =
    useSelector(selectProducts);
  const pageCount = useSelector(selectPageCount);

  // Load category list once.
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Re-fetch products whenever the page or category changes.
  useEffect(() => {
    dispatch(fetchProducts({ page, category }));
  }, [dispatch, page, category]);

  const handleCategoryChange = (e) => dispatch(setCategory(e.target.value));
  const handlePageChange = (_, value) => {
    dispatch(setPage(value));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loading = status === 'loading';

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h3" gutterBottom>
            Discover
          </Typography>
          <Typography color="text.secondary">
            {total > 0
              ? `${total} products${category !== 'all' ? ` in ${category.replace(/-/g, ' ')}` : ''}`
              : 'Browse our catalogue'}
          </Typography>
        </Box>

        {/* Step 4: category-wise filter */}
        <FormControl sx={{ minWidth: 220 }} size="small">
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            labelId="category-label"
            label="Category"
            value={category}
            onChange={handleCategoryChange}
          >
            <MenuItem value="all">All categories</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c.slug} value={c.slug}>
                {c.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Responsive product grid */}
      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
        }}
      >
        {loading
          ? Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <Skeleton
                key={i}
                variant="rounded"
                height={360}
                sx={{ borderRadius: 3.5 }}
              />
            ))
          : items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </Box>

      {!loading && items.length === 0 && !error && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography color="text.secondary">No products found.</Typography>
        </Box>
      )}

      {/* Step 4: pagination */}
      {pageCount > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
            disabled={loading}
          />
        </Box>
      )}
    </Container>
  );
}
