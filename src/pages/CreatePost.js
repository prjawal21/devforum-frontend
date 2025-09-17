import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import postService from '../services/postService';
import './CreatePost.css';

const CreatePost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      
      const postData = {
        title: formData.title.trim(),
        content: formData.content.trim(),
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      };

      const response = await postService.createPost(postData);
      
      // Navigate to the created post
      navigate(`/posts/${response.id}`, { replace: true });
    } catch (err) {
      setError(err.message || 'Failed to create post. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-post-page">
      <div className="create-post-container">
        <div className="page-header">
          <h1>Create New Post</h1>
          <p>Share your knowledge, ask questions, or start a discussion</p>
        </div>

        <form onSubmit={handleSubmit} className="create-post-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter a descriptive title for your post"
              required
              disabled={isLoading}
              maxLength={200}
            />
            <small className="form-hint">
              {formData.title.length}/200 characters
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your post content here. You can include code examples, explanations, questions, or any relevant information..."
              required
              disabled={isLoading}
              rows={15}
            />
            <small className="form-hint">
              Supports plain text and basic formatting
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="javascript, react, nodejs (comma separated)"
              disabled={isLoading}
            />
            <small className="form-hint">
              Add relevant tags separated by commas to help others find your post
            </small>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-success"
              disabled={isLoading}
            >
              {isLoading ? 'Creating Post...' : 'Create Post'}
            </button>
            <button 
              type="button" 
              className="btn"
              onClick={() => navigate(-1)}
              disabled={isLoading}
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="post-guidelines">
          <h3>Posting Guidelines</h3>
          <ul>
            <li>Choose a clear, descriptive title</li>
            <li>Provide detailed context and information</li>
            <li>Use relevant tags to categorize your post</li>
            <li>Be respectful and follow community guidelines</li>
            <li>Search for existing posts before creating duplicates</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;