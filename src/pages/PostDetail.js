import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import postService from '../services/postService';
import commentService from '../services/commentService';
import PostCard from '../components/PostCard';
import './PostDetail.css';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPostData();
  }, [id]);

  const fetchPostData = async () => {
    try {
      setLoading(true);
      const [postResponse, commentsResponse] = await Promise.all([
        postService.getPostById(id),
        commentService.getCommentsByPost(id)
      ]);
      
      setPost(postResponse);
      setComments(commentsResponse.content || commentsResponse);
      setError(null);
    } catch (err) {
      setError('Failed to load post. Please try again.');
      console.error('Error fetching post:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (postId, voteType) => {
    try {
      await postService.votePost(postId, voteType);
      fetchPostData(); // Refresh to get updated vote counts
    } catch (err) {
      console.error('Error voting on post:', err);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading post...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={fetchPostData} className="btn btn-primary">
          Try Again
        </button>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="not-found-container">
        <h2>Post Not Found</h2>
        <p>The post you're looking for doesn't exist or has been removed.</p>
      </div>
    );
  }

  return (
    <div className="post-detail-page">
      <div className="post-detail-container">
        <PostCard 
          post={post} 
          onVote={handleVote} 
          showFullContent={true}
        />
        
        <div className="comments-section">
          <h3>Comments ({comments.length})</h3>
          
          {comments.length > 0 ? (
            <div className="comments-list">
              {comments.map(comment => (
                <div key={comment.id} className="comment">
                  <div className="comment-content">
                    <p>{comment.content}</p>
                  </div>
                  <div className="comment-meta">
                    <span>by {comment.authorUsername}</span>
                    <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-comments">No comments yet. Be the first to comment!</p>
          )}
          
          {/* TODO: Add comment form for authenticated users */}
        </div>
      </div>
    </div>
  );
};

export default PostDetail;