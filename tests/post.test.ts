import { describe, it, expect } from "vitest";
import { createPost, getPostByAuthor, countPostsByAuthor, type Post } from "../src/post";

describe("createPost", () => {
    it("returns a post with the expected shape",()=>{
        const post: Post = createPost({
            title: "Introduction to TDD",
            body: "Write the test first.",
            authorId: 1,
        })
    });

    expect(post).toMatchObject({
        title: "Introduction to TDD",
        body: "Write the test first.",
        authorId: 1,
        tags: [],
    })
})