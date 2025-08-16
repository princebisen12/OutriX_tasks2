import Product from "../models/Product.js";

/**
 * GET /api/products
 * Query params:
 *  q (search), category, brand, minPrice, maxPrice, minRating
 *  sort (price|-price|rating|-rating|createdAt|-createdAt)
 *  page (default 1), limit (default 12)
 */
export async function listProducts(req, res, next) {
  try {
    const {
      q,
      category,
      brand,
      minPrice,
      maxPrice,
      minRating,
      sort,
      page = 1,
      limit = 12
    } = req.query;

    const filter = {};

    if (q) {
      filter.$text = { $search: q };
    }
    if (category) filter.category = category;
    if (brand) filter.brand = brand;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (minRating) {
      filter.rating = { $gte: Number(minRating) };
    }

    const sortMap = {
      price: { price: 1 },
      "-price": { price: -1 },
      rating: { rating: 1 },
      "-rating": { rating: -1 },
      createdAt: { createdAt: 1 },
      "-createdAt": { createdAt: -1 }
    };

    const sortObj = sortMap[sort] || { createdAt: -1 };

    const pageNum = Math.max(parseInt(page) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit) || 12, 1), 100);

    const [items, total] = await Promise.all([
      Product.find(filter)
        .sort(sortObj)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      Product.countDocuments(filter)
    ]);

    res.json({
      items,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (err) {
    next(err);
  }
}
