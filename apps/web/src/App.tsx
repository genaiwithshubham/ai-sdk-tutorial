import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { BlogList } from './pages/BlogList';
import { BlogDetail } from './pages/BlogDetail';



function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                <Routes>
                    <Route path="/" element={<BlogList />} />
                    <Route path="/blog/:id" element={<BlogDetail />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;