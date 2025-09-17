import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './PostCard.css';

const PostCard = ({ post, onVote, showFullContent = false }) => {
  const { isAuthenticated } = useAuth();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return `${Math.floor(diffInHours * 60)}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 24 * 7) {
      return `${Math.floor(diffInHours / 24)}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const truncateContent = (content, maxLength = 300) => {
    if (!content || content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const handleVoteClick = (voteType) => {
    if (!isAuthenticated) {
      alert('Please login to vote');
      return;
    }
    onVote(post.id, voteType);
  };

  return (
    <article className="post-card">
      <div className="post-vote-section">
        <button 
          className="vote-button upvote"
          onClick={() => handleVoteClick('UPVOTE')}
          disabled={!isAuthenticated}
        >
          ▲
        </button>
        <span className="vote-count">{post.voteScore || 0}</span>
        <button 
          className="vote-button downvote"
          onClick={() => handleVoteClick('DOWNVOTE')}
          disabled={!isAuthenticated}
        >
          ▼
        </button>
      </div>

      <div className="post-content">
        <div className="post-header">
          <div className="post-badges">
            {post.pinned && <span className="badge pinned">📌 Pinned</span>}
            {post.locked && <span className="badge locked">🔒 Locked</span>}
          </div>
          
          <h2 className="post-title">
            {showFullContent ? (
              post.title
            ) : (
              <Link to={`/posts/${post.id}`} className="post-title-link">
                {post.title}
              </Link>
            )}
          </h2>
        </div>

        <div className="post-body">
          <p>
            {showFullContent 
              ? post.content 
              : truncateContent(post.content)
            }
          </p>
          {!showFullContent && post.content?.length > 300 && (
            <Link to={`/posts/${post.id}`} className="read-more">
              Read more →
            </Link>
          )}
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="post-footer">
          <div className="post-meta">
            <span className="author">
              👤 {post.authorUsername || 'Anonymous'}
            </span>
            <span className="date">
              📅 {formatDate(post.createdAt)}
            </span>
            <span className="comments">
              💬 {post.commentCount || 0} comments
            </span>
          </div>
          
          {!showFullContent && (
            <Link to={`/posts/${post.id}`} className="view-post-button">
              View Discussion
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default PostCard;