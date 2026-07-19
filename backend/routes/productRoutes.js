const express = require('express');
const router = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { protect, admin } = require('../middleware/auth');
const { productRules } = require('../validators/productValidator');
const validate = require('../middleware/validate');

router.route('/').get(getProducts).post(protect, admin, productRules, validate, createProduct);
router.route('/:id').get(getProduct).put(protect, admin, updateProduct).delete(protect, admin, deleteProduct);

module.exports = router;
