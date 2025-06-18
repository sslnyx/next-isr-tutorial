// app/blog/[id]/page.js

// 這是獲取單一文章資料的函式
async function getPost(id) {
  // ✨ ISR 的魔法和 TypeScript 版本完全一樣！✨
  // Next.js 的 revalidate 功能不依賴於 TypeScript。
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: { revalidate: 60 } // 快取 60 秒
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch post');
  }

  return res.json();
}

// 這是動態頁面的 Server Component
// 注意 props 的解構 { params }，不需要定義型別
export default async function PostPage({ params }) {
  const post = await getPost(params.id);
  
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-lg text-gray-700 mb-2">文章 ID: {post.id}</p>
      <p className="text-gray-500 mb-8">頁面生成時間: {new Date().toLocaleTimeString()}</p>
      <div className="prose lg:prose-xl">
        <p>{post.body}</p>
      </div>
    </main>
  );
}