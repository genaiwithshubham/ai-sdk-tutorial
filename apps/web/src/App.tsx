import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { BlogList } from './pages/BlogList';
import { BlogDetail } from './pages/BlogDetail';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient()


function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <div className="min-h-screen bg-gray-50">
                    <Routes>
                        <Route path="/" element={<BlogList />} />
                        <Route path="/blog/:id" element={<BlogDetail />} />
                    </Routes>
                </div>
            </Router>
        </QueryClientProvider>
    );
}

export default App;