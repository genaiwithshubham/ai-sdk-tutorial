import { Router, Request, Response } from 'express';
import { Blog } from '../types/blog';
import { getAllBlogs, getBlogById } from '../data/blogs';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  try {
    const blogs: Blog[] = getAllBlogs();

    res.json({
      success: true,
      data: blogs,
      count: blogs.length
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch blogs'
    });
  }
});

router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'Blog ID is required'
      });
    }

    const blog: Blog | undefined = getBlogById(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        error: `Blog with ID ${id} not found`
      });
    }

    res.json({
      success: true,
      data: blog
    });
  } catch (error) {
    console.error('Error fetching blog:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch blog'
    });
  }
});

export default router;