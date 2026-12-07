import { describe, it, expect } from "vitest";
import { createPost, getPostbyAuthor, getCountbyAuthor, type Post } from "../src/post";

describe("createPost", () => {
    it("returns a post with the expected shape",()=>{
        const post: Post = createPost({
            title: "Introduction to TDD",
            body: "Write the test first.",
            authorId: 1,
        })

        expect(post).toMatchObject({
            title: "Introduction to TDD",
            body: "Write the test first.",
            authorId: 1,
            tags: [],
        })
    });
})

describe("posts", () => {
	it("creates a post for an author", () => {
		createPost("Alice");

        expect(getPostbyAuthor("Alice")).toContain("Hello world");
	});

	it("counts posts by author", () => {
		createPost("Bob");
		createPost("Bob");

        expect(getCountbyAuthor("Bob")).toBe(2);
	});

	it("returns null when author has no posts", () => {
        expect(getPostbyAuthor("Charlie")).toBeNull();
	});
});