import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { BlogList } from './pages/BlogList';
import { BlogDetail } from './pages/BlogDetail';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ChatUI from './components/ChatUI';

const queryClient = new QueryClient()


function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <div className="min-h-screen bg-gray-50">
                    <Routes>
                        <Route path="/" element={<BlogList />} />
                        <Route path="/blog/:id" element={<BlogDetail />} />
                        <Route path="/chat" element={<ChatUI />} />
                    </Routes>
                </div>
            </Router>
        </QueryClientProvider>
    );
}

export default App;