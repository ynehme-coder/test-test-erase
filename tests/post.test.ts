import { createPost } from "../src/post";
import { getPostbyAuthor } from "../src/post";
import { getCountbyAuthor } from "../src/post";
import { describe, expect, it } from "vitest";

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