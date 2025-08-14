import { test, expect } from "@playwright/test";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";

test.describe("JSONPlaceholder API Tests", () => {
  test("should get all posts", async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/posts`);

    expect(response.status()).toBe(200);

    const posts = await response.json();
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts.length).toBeGreaterThan(0);

    // Validate first post structure
    const firstPost = posts[0];
    expect(firstPost).toHaveProperty("id");
    expect(firstPost).toHaveProperty("title");
    expect(firstPost).toHaveProperty("body");
    expect(firstPost).toHaveProperty("userId");
  });

  test("should get single post by ID", async ({ request }) => {
    const postId = 1;
    const response = await request.get(`${API_BASE_URL}/posts/${postId}`);

    expect(response.status()).toBe(200);

    const post = await response.json();
    expect(post.id).toBe(postId);
    expect(typeof post.title).toBe("string");
    expect(typeof post.body).toBe("string");
    expect(typeof post.userId).toBe("number");
  });

  test("should create a new post", async ({ request }) => {
    const newPost = {
      title: "Test Post",
      body: "This is a test post created by Playwright",
      userId: 1,
    };

    const response = await request.post(`${API_BASE_URL}/posts`, {
      data: newPost,
    });

    expect(response.status()).toBe(201);

    const createdPost = await response.json();
    expect(createdPost.title).toBe(newPost.title);
    expect(createdPost.body).toBe(newPost.body);
    expect(createdPost.userId).toBe(newPost.userId);
    expect(createdPost.id).toBeDefined();
  });

  test("should update a post", async ({ request }) => {
    const postId = 1;
    const updatedData = {
      id: postId,
      title: "Updated Test Post",
      body: "This post has been updated",
      userId: 1,
    };

    const response = await request.put(`${API_BASE_URL}/posts/${postId}`, {
      data: updatedData,
    });

    expect(response.status()).toBe(200);

    const updatedPost = await response.json();
    expect(updatedPost.title).toBe(updatedData.title);
    expect(updatedPost.body).toBe(updatedData.body);
  });

  test("should delete a post", async ({ request }) => {
    const postId = 1;
    const response = await request.delete(`${API_BASE_URL}/posts/${postId}`);

    expect(response.status()).toBe(200);
  });

  test("should handle 404 error for non-existent post", async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/posts/999999`);

    expect(response.status()).toBe(404);
  });

  test("should get users and validate response time", async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get(`${API_BASE_URL}/users`);
    const endTime = Date.now();

    expect(response.status()).toBe(200);

    // Response time should be under 2 seconds
    const responseTime = endTime - startTime;
    expect(responseTime).toBeLessThan(2000);

    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBe(10);
  });
});
