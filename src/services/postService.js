import api from './api';

const postService = {
  async getAllPosts(params = {}) {
    const response = await api.get('/posts', { params });
    return response.data;
  },

  async getPostById(id) {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  },

  async createPost(postData) {
    const response = await api.post('/posts', postData);
    return response.data;
  },

  async updatePost(id, postData) {
    const response = await api.put(`/posts/${id}`, postData);
    return response.data;
  },

  async deletePost(id) {
    const response = await api.delete(`/posts/${id}`);
    return response.data;
  },

  async votePost(postId, voteType) {
    const response = await api.post(`/votes/post/${postId}`, { voteType });
    return response.data;
  },

  async pinPost(postId) {
    const response = await api.patch(`/posts/${postId}/pin`);
    return response.data;
  },

  async lockPost(postId) {
    const response = await api.patch(`/posts/${postId}/lock`);
    return response.data;
  },

  async searchPosts(query, params = {}) {
    const response = await api.get('/posts/search', { 
      params: { ...params, q: query }
    });
    return response.data;
  }
};

export default postService;