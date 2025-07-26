import { Blog } from '../types/blog';

export const blogs: Blog[] = [
    {
        id: '1',
        title: 'Getting Started with TypeScript and Express',
        excerpt: 'Learn how to set up a robust backend API using TypeScript and Express.js with best practices.',
        content: `# Getting Started with TypeScript and Express

TypeScript has revolutionized the way we write JavaScript applications, bringing type safety and enhanced developer experience to the ecosystem. When combined with Express.js, it creates a powerful foundation for building scalable backend applications.

## Why TypeScript?

TypeScript offers several advantages:
- **Type Safety**: Catch errors at compile time
- **Better IDE Support**: Enhanced autocomplete and refactoring
- **Improved Maintainability**: Self-documenting code with interfaces
- **Modern JavaScript Features**: Use the latest ECMAScript features

## Setting Up Your Project

First, initialize your project and install the necessary dependencies...`,
        author: 'John Doe',
        publishedAt: '2024-01-15T10:00:00Z',
        readTime: 8,
        tags: ['typescript', 'express', 'nodejs', 'backend']
    },
    {
        id: '2',
        title: 'Building RESTful APIs with Express',
        excerpt: 'A comprehensive guide to designing and implementing RESTful APIs using Express.js.',
        content: `# Building RESTful APIs with Express

REST (Representational State Transfer) is an architectural style for designing networked applications. It relies on a stateless, client-server communication protocol.

## REST Principles

1. **Client-Server Architecture**: Separation of concerns
2. **Stateless**: Each request contains all necessary information
3. **Cacheable**: Responses should be cacheable when appropriate
4. **Uniform Interface**: Consistent resource identification
5. **Layered System**: Architecture can be composed of hierarchical layers

## HTTP Methods and Their Usage

- **GET**: Retrieve resources
- **POST**: Create new resources
- **PUT**: Update existing resources
- **DELETE**: Remove resources
- **PATCH**: Partial updates

Let's implement these concepts in Express...`,
        author: 'Jane Smith',
        publishedAt: '2024-01-20T14:30:00Z',
        readTime: 12,
        tags: ['rest', 'api', 'express', 'http', 'web-development']
    },
    {
        id: '3',
        title: 'Database Integration with Prisma and PostgreSQL',
        excerpt: 'Integrate your Express app with PostgreSQL using Prisma ORM for type-safe database operations.',
        content: `# Database Integration with Prisma and PostgreSQL

Prisma is a next-generation ORM that makes database access easy and type-safe. Combined with PostgreSQL, it provides a robust solution for data persistence.

## Why Prisma?

- **Type Safety**: Generated types based on your schema
- **Auto-completion**: IntelliSense support for database queries
- **Migration System**: Version control for your database schema
- **Query Optimization**: Efficient query generation

## Setting Up Prisma

First, install Prisma CLI and initialize your project:

\`\`\`bash
npm install prisma @prisma/client
npx prisma init
\`\`\`

## Defining Your Schema

Create your database schema in \`prisma/schema.prisma\`:

\`\`\`prisma
model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String?
  posts Post[]
}

model Post {
  id        Int     @id @default(autoincrement())
  title     String
  content   String?
  published Boolean @default(false)
  author    User    @relation(fields: [authorId], references: [id])
  authorId  Int
}
\`\`\``,
        author: 'Mike Johnson',
        publishedAt: '2024-01-25T09:15:00Z',
        readTime: 15,
        tags: ['prisma', 'postgresql', 'database', 'orm', 'typescript']
    },
    {
        id: '4',
        title: 'Authentication and Authorization in Express',
        excerpt: 'Implement secure authentication and authorization using JWT tokens and middleware.',
        content: `# Authentication and Authorization in Express

Security is paramount in web applications. Proper authentication and authorization ensure that only authorized users can access protected resources.

## Authentication vs Authorization

- **Authentication**: Verifying who the user is
- **Authorization**: Determining what the authenticated user can do

## JWT (JSON Web Tokens)

JWT is a compact, URL-safe means of representing claims between parties. It consists of three parts:

1. **Header**: Token type and signing algorithm
2. **Payload**: Claims about the user
3. **Signature**: Verification signature

## Implementation Strategy

1. User provides credentials (email/password)
2. Server validates credentials
3. Server generates JWT token
4. Client includes token in subsequent requests
5. Server validates token for protected routes

Let's implement this step by step...`,
        author: 'Sarah Wilson',
        publishedAt: '2024-02-01T11:45:00Z',
        readTime: 10,
        tags: ['authentication', 'jwt', 'security', 'express', 'middleware']
    },
    {
        id: '5',
        title: 'Error Handling Best Practices',
        excerpt: 'Learn how to implement robust error handling in your Express applications.',
        content: `# Error Handling Best Practices in Express

Proper error handling is crucial for building reliable applications. It helps provide meaningful feedback to users and assists developers in debugging issues.

## Types of Errors

1. **Operational Errors**: Expected errors that occur during normal operation
2. **Programming Errors**: Bugs in the code that need to be fixed

## Error Handling Strategies

### 1. Synchronous Error Handling

For synchronous code, you can use try-catch blocks:

\`\`\`javascript
app.get('/sync-error', (req, res, next) => {
  try {
    // Potentially error-throwing code
    const result = someSyncOperation();
    res.json(result);
  } catch (error) {
    next(error);
  }
});
\`\`\`

### 2. Asynchronous Error Handling

For async operations, ensure errors are properly caught:

\`\`\`javascript
app.get('/async-error', async (req, res, next) => {
  try {
    const result = await someAsyncOperation();
    res.json(result);
  } catch (error) {
    next(error);
  }
});
\`\`\`

## Custom Error Classes

Creating custom error classes helps categorize and handle different types of errors...`,
        author: 'David Brown',
        publishedAt: '2024-02-05T16:20:00Z',
        readTime: 7,
        tags: ['error-handling', 'express', 'debugging', 'best-practices']
    },
    {
        id: '6',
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
        id: '7',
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
        id: '8',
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
        id: '9',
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
        id: '10',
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

export const getBlogById = (id: string): Blog | undefined => {
    return blogs.find(blog => blog.id === id);
};

export const getAllBlogs = (): Blog[] => {
    return blogs;
};