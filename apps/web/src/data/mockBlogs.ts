export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  readTime: number;
  tags: string[];
}

export const mockBlogs: Blog[] = [
  {
    id: '1',
    title: 'The Future of Web Development',
    excerpt: 'Exploring the latest trends and technologies shaping the future of web development.',
    content: `
      <p>Web development has evolved dramatically over the past decade, and the pace of change shows no signs of slowing down. From the rise of modern JavaScript frameworks to the emergence of new paradigms like serverless computing and edge computing, developers today have more tools and options than ever before.</p>
      
      <h2>The Rise of Meta-Frameworks</h2>
      <p>One of the most significant trends in web development is the rise of meta-frameworks. These frameworks build on top of existing libraries like React, Vue, and Svelte to provide opinionated solutions for common web development challenges. Next.js, Nuxt.js, and SvelteKit are prime examples of this trend.</p>
      
      <h2>Edge Computing and Performance</h2>
      <p>Edge computing is revolutionizing how we think about web performance. By moving computation closer to users, we can deliver faster, more responsive web experiences. This shift is particularly important for global applications that need to serve users across different geographical regions.</p>
      
      <h2>The JavaScript Ecosystem</h2>
      <p>The JavaScript ecosystem continues to mature, with new tools and frameworks emerging regularly. TypeScript has become the de facto standard for large-scale JavaScript applications, providing type safety and better developer experience.</p>
      
      <p>As we look to the future, it's clear that web development will continue to evolve, driven by the need for better performance, developer experience, and user satisfaction.</p>
    `,
    author: 'Sarah Chen',
    publishedAt: '2024-01-15',
    readTime: 8,
    tags: ['web development', 'javascript', 'future tech', 'react']
  },
  {
    id: '2',
    title: 'Building Scalable React Applications',
    excerpt: 'Best practices and patterns for creating maintainable React applications at scale.',
    content: `
      <p>Building scalable React applications requires careful planning, thoughtful architecture, and adherence to best practices. As applications grow in complexity, maintaining code quality and performance becomes increasingly challenging.</p>
      
      <h2>Component Architecture</h2>
      <p>A well-structured component architecture is the foundation of any scalable React application. This involves creating reusable components, establishing clear component hierarchies, and implementing proper separation of concerns.</p>
      
      <h2>State Management</h2>
      <p>Effective state management is crucial for scalable applications. While React's built-in state management is sufficient for smaller applications, larger applications often benefit from dedicated state management solutions like Redux, Zustand, or Jotai.</p>
      
      <h2>Performance Optimization</h2>
      <p>Performance optimization should be considered from the beginning of the development process. This includes implementing code splitting, lazy loading, memoization, and other optimization techniques to ensure your application remains fast as it grows.</p>
      
      <h2>Testing Strategies</h2>
      <p>A comprehensive testing strategy is essential for maintaining code quality in large applications. This includes unit tests, integration tests, and end-to-end tests to ensure your application works correctly across all scenarios.</p>
    `,
    author: 'Michael Rodriguez',
    publishedAt: '2024-01-12',
    readTime: 12,
    tags: ['react', 'scalability', 'architecture', 'javascript']
  },
  {
    id: '3',
    title: 'CSS Grid vs Flexbox: When to Use Which',
    excerpt: 'A comprehensive guide to understanding the differences and use cases for CSS Grid and Flexbox.',
    content: `
      <p>CSS Grid and Flexbox are two powerful layout systems that have revolutionized how we create layouts on the web. While they might seem similar at first glance, they serve different purposes and excel in different scenarios.</p>
      
      <h2>Understanding Flexbox</h2>
      <p>Flexbox is designed for one-dimensional layouts. It's perfect for distributing space along a single axis, whether horizontal or vertical. Flexbox excels at creating flexible, responsive layouts where items need to grow, shrink, or wrap based on available space.</p>
      
      <h2>Understanding CSS Grid</h2>
      <p>CSS Grid is designed for two-dimensional layouts. It allows you to create complex layouts with rows and columns, making it ideal for page-level layouts and components that require precise positioning in both dimensions.</p>
      
      <h2>When to Use Flexbox</h2>
      <p>Use Flexbox when you need to:</p>
      <ul>
        <li>Create navigation bars</li>
        <li>Center content vertically or horizontally</li>
        <li>Distribute space evenly between items</li>
        <li>Create responsive card layouts</li>
      </ul>
      
      <h2>When to Use CSS Grid</h2>
      <p>Use CSS Grid when you need to:</p>
      <ul>
        <li>Create complex page layouts</li>
        <li>Position items in both rows and columns</li>
        <li>Create magazine-style layouts</li>
        <li>Build dashboard interfaces</li>
      </ul>
    `,
    author: 'Emma Thompson',
    publishedAt: '2024-01-10',
    readTime: 6,
    tags: ['css', 'flexbox', 'grid', 'layout', 'web development']
  },
  {
    id: '4',
    title: 'Understanding TypeScript Generics',
    excerpt: 'A deep dive into TypeScript generics and how they can make your code more flexible and reusable.',
    content: `
      <p>TypeScript generics are one of the most powerful features of the language, allowing you to create reusable components and functions that work with multiple types while maintaining type safety.</p>
      
      <h2>What Are Generics?</h2>
      <p>Generics allow you to create components that work with multiple types rather than a single one. They provide a way to make components reusable while preserving type information.</p>
      
      <h2>Basic Generic Functions</h2>
      <p>The simplest use of generics is in functions. Instead of working with specific types, you can use type variables that will be determined when the function is called.</p>
      
      <h2>Generic Interfaces and Classes</h2>
      <p>Generics aren't limited to functions. You can also use them with interfaces and classes to create flexible, reusable data structures and components.</p>
      
      <h2>Advanced Generic Patterns</h2>
      <p>Advanced generic patterns include conditional types, mapped types, and utility types. These patterns allow you to create sophisticated type transformations and constraints.</p>
    `,
    author: 'David Park',
    publishedAt: '2024-01-08',
    readTime: 10,
    tags: ['typescript', 'generics', 'programming', 'javascript']
  },
  {
    id: '5',
    title: 'Modern CSS Techniques for Better UX',
    excerpt: 'Explore modern CSS techniques that can significantly improve user experience and interface design.',
    content: `
      <p>Modern CSS has evolved to provide developers with powerful tools for creating exceptional user experiences. From subtle animations to responsive design patterns, CSS can significantly impact how users interact with your website.</p>
      
      <h2>CSS Custom Properties</h2>
      <p>CSS custom properties (variables) enable dynamic theming and consistent design systems. They allow for real-time style updates and make maintaining large stylesheets much easier.</p>
      
      <h2>Container Queries</h2>
      <p>Container queries represent the next evolution in responsive design, allowing components to respond to their container's size rather than the viewport size.</p>
      
      <h2>Smooth Animations</h2>
      <p>Well-crafted animations can guide users through your interface and provide visual feedback. Modern CSS provides powerful animation capabilities while maintaining good performance.</p>
      
      <h2>Focus Management</h2>
      <p>Proper focus management is crucial for accessibility. Modern CSS provides tools for creating clear focus indicators and managing focus flow in complex interfaces.</p>
    `,
    author: 'Lisa Wang',
    publishedAt: '2024-01-05',
    readTime: 7,
    tags: ['css', 'ux', 'design', 'accessibility', 'web development']
  }
];