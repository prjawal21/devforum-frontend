import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import postService from '../services/postService';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [searchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    sortBy: 'createdAt',
    sortDir: 'desc',
    page: 0,
    size: 10
  });

  const searchQuery = searchParams.get('search');

  useEffect(() => {
    fetchPosts();
  }, [filters, searchQuery]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      let response;
      
      if (searchQuery) {
        response = await postService.searchPosts(searchQuery, filters);
      } else {
        response = await postService.getAllPosts(filters);
      }
      
      setPosts(response.content || response);
      setError(null);
    } catch (err) {
      setError('Failed to fetch posts. Please try again.');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSortChange = (sortBy) => {
    setFilters(prev => ({
      ...prev,
      sortBy,
      sortDir: prev.sortBy === sortBy && prev.sortDir === 'desc' ? 'asc' : 'desc',
      page: 0
    }));
  };

  const handleVote = async (postId, voteType) => {
    if (!isAuthenticated) {
      alert('Please login to vote on posts');
      return;
    }

    try {
      await postService.votePost(postId, voteType);
      // Refresh posts to get updated vote counts
      fetchPosts();
    } catch (err) {
      console.error('Error voting on post:', err);
      alert('Failed to vote. Please try again.');
    }
  };

  if (loading && posts.length === 0) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading posts...</p>
      </div>
    );
  }

  return (
    <div className="home">
      <div className="home-container">
        <div className="home-header">
          <div className="home-title">
            <h1>
              {searchQuery ? `Search results for "${searchQuery}"` : 'Latest Discussions'}
            </h1>
            <p className="subtitle">
              {searchQuery 
                ? `Found ${posts.length} posts matching your search`
                : 'Discover and participate in developer discussions'
              }
            </p>
          </div>
          
          {isAuthenticated && (
            <Link to="/create-post" className="create-post-button">
              ➕ New Post
            </Link>
          )}
        </div>

        <div className="home-filters">
          <div className="sort-options">
            <span className="filter-label">Sort by:</span>
            <button 
              className={`sort-button ${filters.sortBy === 'createdAt' ? 'active' : ''}`}
              onClick={() => handleSortChange('createdAt')}
            >
              Latest {filters.sortBy === 'createdAt' && (filters.sortDir === 'desc' ? '↓' : '↑')}
            </button>
            <button 
              className={`sort-button ${filters.sortBy === 'voteScore' ? 'active' : ''}`}
              onClick={() => handleSortChange('voteScore')}
            >
              Popular {filters.sortBy === 'voteScore' && (filters.sortDir === 'desc' ? '↓' : '↑')}
            </button>
            <button 
              className={`sort-button ${filters.sortBy === 'commentCount' ? 'active' : ''}`}
              onClick={() => handleSortChange('commentCount')}
            >
              Most Discussed {filters.sortBy === 'commentCount' && (filters.sortDir === 'desc' ? '↓' : '↑')}
            </button>
          </div>
        </div>

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchPosts}>Try Again</button>
          </div>
        )}

        <div className="posts-list">
          {posts.length > 0 ? (
            posts.map(post => (
              <PostCard 
                key={post.id} 
                post={post} 
                onVote={handleVote}
                showFullContent={false}
              />
            ))
          ) : (
            <div className="no-posts">
              <h3>No posts found</h3>
              <p>
                {searchQuery 
                  ? 'Try adjusting your search terms or browse all posts.'
                  : 'Be the first to start a discussion!'
                }
              </p>
              {!searchQuery && isAuthenticated && (
                <Link to="/create-post" className="create-first-post">
                  Create the first post
                </Link>
              )}
            </div>
          )}
        </div>

        {posts.length > 0 && (
          <div className="pagination">
            <button 
              onClick={() => setFilters(prev => ({ ...prev, page: Math.max(0, prev.page - 1) }))}
              disabled={filters.page === 0 || loading}
            >
              Previous
            </button>
            <span>Page {filters.page + 1}</span>
            <button 
              onClick={() => setFilters(prev => ({ ...prev, page: prev.page + 1 }))}
              disabled={posts.length < filters.size || loading}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;