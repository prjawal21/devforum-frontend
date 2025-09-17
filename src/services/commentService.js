import api from './api';

const commentService = {
  async getCommentsByPost(postId, params = {}) {
    const response = await api.get(`/comments/post/${postId}`, { params });
    return response.data;
  },

  async createComment(commentData) {
    const response = await api.post('/comments', commentData);
    return response.data;
  },

  async updateComment(id, commentData) {
    const response = await api.put(`/comments/${id}`, commentData);
    return response.data;
  },

  async deleteComment(id) {
    const response = await api.delete(`/comments/${id}`);
    return response.data;
  },

  async voteComment(commentId, voteType) {
    const response = await api.post(`/votes/comment/${commentId}`, { voteType });
    return response.data;
  },

  async getReplies(commentId, params = {}) {
    const response = await api.get(`/comments/${commentId}/replies`, { params });
    return response.data;
  }
};

export default commentService;