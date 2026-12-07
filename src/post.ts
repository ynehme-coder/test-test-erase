export type Post = {
  id: number;
  title: string;
  body: string;
  authorId: number;
  tags: string[];
  createdAt: string;
};

type PostInput = {
  title: string;
  body: string;
  authorId: number;
  tags?: string[];
};

const posts: Post[] = [];
const authors: string[] = [];

export function createPost(input: PostInput | string): Post {
  const isAuthorName = typeof input === "string";
  const authorId = isAuthorName
    ? authors.indexOf(input) === -1
      ? authors.push(input)
      : authors.indexOf(input) + 1
    : input.authorId;

  const post: Post = {
    id: posts.length + 1,
    title: isAuthorName ? "Hello world" : input.title,
    body: isAuthorName ? "Hello world" : input.body,
    authorId,
    tags: isAuthorName ? [] : input.tags ?? [],
    createdAt: new Date().toISOString(),
  };

  posts.push(post);
  return post;
}

export function getPostbyAuthor(input: any): string[] | null {
  const authorIndex = authors.indexOf(input);

  const result = posts
    .filter(post => post.authorId === authorIndex + 1)
    .map(post => post.title);

  return result.length === 0 ? null : result;
}

export function getCountbyAuthor(input: any): number {
  const authorIndex = authors.indexOf(input);

  return posts.filter(
    post => post.authorId === authorIndex + 1
  ).length;
}

export function BookbyAuthor(input: any): Post {
  return {} as Post;
}